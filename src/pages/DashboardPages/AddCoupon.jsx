import React, { useState } from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import CouponsForm from '../../Components/DashboardComponents/CouponsForm';
import Swal from 'sweetalert2';

const AddCoupon = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Fetch coupons
    const { data: coupons = [], isLoading } = useQuery({
        queryKey: ['couponsData'],
        queryFn: async () => {
            const result = await axiosSecure.get('/coupons');
            return result.data;
        }
    });

    // Mutation to invalidate coupon
    const invalidateCoupon = useMutation({
        mutationFn: async (id) => {
            return axiosSecure.patch(`/coupons/invalidate/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['couponsData']);
        }
    });

    // Mutation to add coupon
    const addCouponMutation = useMutation({
        mutationFn: async (couponData) => {
            return axiosSecure.post('/coupons', couponData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['couponsData']);
            setIsFormOpen(false);
        }
    });

    const handleInvalidate = (id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to invalidate this coupon?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Invalidate it!"
        }).then((result) => {
            
            if (result.isConfirmed) {
                invalidateCoupon.mutate(id);
                Swal.fire({
                    title: "Invalidated",
                    text: "this coupon has been invalidated",
                    icon: "success"
                });
            }
        });

        

    };

    const handleAddCoupon = () => {
        setIsFormOpen(true);
    };

    const handleFormSubmit = (data) => {

        addCouponMutation.mutate(data);
    };

    const handleFormClose = () => {
        setIsFormOpen(false);
    };

    return (
        <div className="max-w-3xl mx-auto mt-10 p-6 bg-base-200 rounded shadow">
            <div className="flex justify-end mb-4">
                <button
                    className="btn btn-primary"
                    onClick={handleAddCoupon}
                >
                    Add Coupon
                </button>
            </div>
            <h2 className="text-2xl font-bold mb-4">Coupons</h2>
            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr>
                            <th>Coupon Code</th>
                            <th>Percentage</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={4} className="text-center">Loading...</td>
                            </tr>
                        ) : coupons.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="text-center text-gray-400">No coupons found.</td>
                            </tr>
                        ) : (
                            coupons.map((coupon) => (
                                <tr key={coupon._id}>
                                    <td>{coupon.code}</td>
                                    <td>{coupon.percentage}%</td>
                                    <td>
                                        {coupon.valid ? (
                                            <span className="text-green-600 font-semibold">Valid</span>
                                        ) : (
                                            <span className="text-red-600 font-semibold">Invalid</span>
                                        )}
                                    </td>
                                    <td className="flex gap-2 justify-center">
                                        <button
                                            className="btn btn-sm btn-error"
                                            disabled={!coupon.valid}
                                            onClick={() => handleInvalidate(coupon._id)}
                                        >
                                            Invalidate
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {/* CouponsForm Modal */}
            <CouponsForm
                isOpen={isFormOpen}
                onClose={handleFormClose}
                onSubmit={handleFormSubmit}
            />
        </div>
    );
};

export default AddCoupon;