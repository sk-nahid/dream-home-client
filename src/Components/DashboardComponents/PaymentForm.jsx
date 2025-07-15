import React, { useEffect, useState } from 'react';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import Loading from "../../Components/SharedComponents/Loading"

const PaymentForm = ({ agreement }) => {
    const stripe = useStripe();
    const elements = useElements();
    const axiosSecure = useAxiosSecure();
    const [paymentMessage, setPaymentMessage] = useState('');
    const [couponCode, setCouponCode] = useState('')
    const [discount, setDiscount] = useState(0);
    const [pendingApply, setPendingApply] = useState(false);


    const {
        register,
        handleSubmit,
        setError,
        setValue,
        watch,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: agreement?.name || '',
            email: agreement?.email || '',
            coupon: '',
        },
    });

    const rentUSD = agreement.rentUSD;
    const discountedAmount = rentUSD - (rentUSD * discount) / 100;
    const amountInCents = Math.round(discountedAmount * 100);

    const mutation = useMutation({
        mutationFn: async (stripeData) => {
            const res = await axiosSecure.post('/api/stripe/create-payment-intent', stripeData);
            return res.data;
        },
        onSuccess: async (data) => {
            const clientSecret = data.clientSecret;

            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement(CardElement),
                    billing_details: {
                        name: watch("name"),
                        email: watch("email"),

                    },
                },
            });


            Swal.fire({
                title: "payment successful",
                icon: "success",
                draggable: true
            });
            const paymentHistory = {
                amountUSD: agreement.rentUSD,
                email: agreement.email,
                discountPars: `${discount}%`,
                discountedAmount,
                transactionId: result.paymentIntent.id,
                currency: result.paymentIntent.currency,
                ...(couponCode && { couponCode }),
                payAt: new Date()

            }

            if (result.paymentIntent) {

                //update paymentStatus;
                const updateDoc = { paymentStatus: "paid" }

                const result = await axiosSecure.patch(`/agreements/${agreement._id}`, updateDoc)


                //const payment history
                const addPaymentHistory = await axiosSecure.post('/payments', paymentHistory)


                reset()
            }
            if (result.error) {
                setPaymentMessage(result.error.message);
            } else if (result.paymentIntent.status === 'succeeded') {
                setPaymentMessage('✅ Payment successful!');
                // Optionally post payment record here
            }
        },
        onError: (error) => {
            setPaymentMessage('❌ Payment failed. Please try again.');
        },
    });
    const { data: coupon, isLoading, refetch } = useQuery({
        queryKey: ['coupons', couponCode],
        enabled: false, // turn off automatic fetch
        queryFn: async () => {
            const res = await axiosSecure.get(`/coupons?code=${couponCode}`);
            return res.data;
        },
    });


    useEffect(() => {
        if (!couponCode) return;

        // refetch manually when couponCode changes
        refetch().then(({ data }) => {
            if (data?.code === couponCode) {
                setDiscount(data.percentage);
            } else {
                setDiscount(0);
                setError('coupon', {
                    type: 'manual',
                    message: 'Invalid coupon code',
                });
            }
        });
    }, [couponCode, refetch, setError]);


    console.log(coupon)
    if (isLoading) {
        return <Loading></Loading>
    }
    const handleApplyCoupon = async () => {
        const code = watch('coupon');
        setCouponCode(code); // this triggers React Query fetch
    };


    const onSubmit = () => {
        if (!stripe || !elements) {
            setPaymentMessage('Stripe is not loaded yet.');
            return;
        }
        mutation.mutate({ amount: amountInCents });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input
                type="text"
                placeholder="Full Name"
                className="input input-bordered w-full"
                {...register('name', { required: true })}
            />
            {errors.name && <p className="text-red-500 text-sm">Name is required</p>}

            <input
                type="email"
                placeholder="Email"
                className="input input-bordered w-full"
                {...register('email', { required: true })}
            />
            {errors.email && <p className="text-red-500 text-sm">Email is required</p>}

            <input
                type="text"
                value={`Apt ${agreement.apartmentNo} | Block ${agreement.block} | Floor ${agreement.floor}`}
                readOnly
                className="input input-bordered w-full"
            />

            <input
                type="text"
                value={`Rent: $${rentUSD}`}
                readOnly
                className="input input-bordered w-full"
            />

            <div className="flex gap-2 items-center">
                <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    className="input input-bordered w-full"
                    {...register('coupon')}
                />
                <button type="button" className="btn btn-secondary" onClick={handleApplyCoupon}>
                    Apply
                </button>
            </div>
            {errors.coupon && <p className="text-red-500 text-sm">{errors.coupon.message}</p>}
            {discount > 0 && (
                <p className="text-green-600 text-sm">
                    🎉 {discount}% discount applied! New Total: ${discountedAmount.toFixed(2)}
                </p>
            )}

            <div className="border p-2 rounded">
                <CardElement />
            </div>

            <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={!stripe || mutation.isLoading}
            >
                {mutation.isLoading ? 'Processing...' : `Pay $${discountedAmount.toFixed(2)}`}
            </button>

            {paymentMessage && <p className="text-sm text-center mt-2">{paymentMessage}</p>}
        </form>
    );
};

export default PaymentForm;
