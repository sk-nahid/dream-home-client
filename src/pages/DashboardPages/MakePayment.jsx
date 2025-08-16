import { loadStripe } from '@stripe/stripe-js';
import { FaDoorOpen, FaBuilding, FaDollarSign, FaCalendarAlt } from "react-icons/fa";
import React, { useState } from 'react';
import PaymentForm from '../../Components/DashboardComponents/PaymentForm';
import { Elements } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useAuth from '../../Hooks/useAuth';
import Modal from 'react-modal';

Modal.setAppElement('#root'); // required for accessibility

const stripePromise = loadStripe("pk_test_51ReULnLS8z7cqGlOnCgED8lO5nVfb63K7bPOtV3j6ObRPliIBLs2OezV63ADJPMhW9g4G4A7xWAr3PYuqfXO2kjm00OuNCmL3s");

const MakePayment = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const [selectedAgreement, setSelectedAgreement] = useState(null);

    const { data: agreements = [], isLoading } = useQuery({
        queryKey: ['agreementData'],
        enabled: !!user?.email,
        queryFn: async () => {
            const result = await axiosSecure.get(`/agreements?email=${user.email}`);
            return result.data;
        }
    });
    

    if (isLoading) {
        return <h1>Loading...</h1>;
    }
    console.log(agreements)

    const openModal = (agreement) => {
        setSelectedAgreement(agreement);
    };

    const closeModal = () => {
        setSelectedAgreement(null);
    };

    return (
        <div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {agreements.map((agreement, index) => (
                    <div
                        key={index}
                        className="card bg-secondary/60 shadow-md border border-base-200"
                    >
                        <div className="card-body space-y-3">
                            <div className="text-lg font-semibold flex items-center gap-2">
                                <FaDoorOpen className="text-primary" />
                                Apt {agreement.apartmentNo} — Block {agreement.block}
                            </div>

                            <p className="flex items-center gap-2 text-sm text-gray-50">
                                <FaBuilding className="text-gray-500" /> Floor: {agreement.floor}
                            </p>

                            <p className="flex items-center gap-2 text-sm">
                                <FaDollarSign className="text-green-600" />
                                Rent: <span className="font-medium">${agreement.rentUSD}</span>
                            </p>

                            <p className="text-sm">
                                Status:{" "}
                                <span
                                    className={`font-medium ${
                                        agreement.status === "pending"
                                            ? "text-yellow-500"
                                            : agreement.status === "rejected"
                                            ? "text-red-500"
                                            : "text-green-600"
                                    }`}
                                >
                                    {agreement.status}
                                </span>
                            </p>

                            <p className="flex items-center gap-2 text-sm text-gray-50">
                                <FaCalendarAlt /> Requested:{" "}
                                {new Date(agreement.createAt).toLocaleDateString()}
                            </p>

                            <div className="card-actions mt-2">
                                <button
                                    disabled={agreement.status !== "checked" || agreement.paymentStatus==="paid"}
                                    onClick={() => openModal(agreement)}
                                    className="btn btn-primary btn-sm w-full disabled:btn-disabled"
                                >
                                    Make Payment
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Section */}
            <Modal
                isOpen={!!selectedAgreement}
                onRequestClose={closeModal}
                contentLabel="Payment Modal"
                className="max-w-xl mx-auto mt-20 bg-white p-6 rounded shadow-lg relative"
                overlayClassName="fixed inset-0 bg-black/50 flex items-start justify-center z-50"
            >
                <button
                    onClick={closeModal}
                    className="absolute top-2 right-3 text-xl text-gray-400 hover:text-gray-600"
                >
                    &times;
                </button>
                <h2 className="text-lg font-semibold mb-4">Complete Your Payment</h2>
                {selectedAgreement && (
                    <Elements stripe={stripePromise}>
                        <PaymentForm agreement={selectedAgreement} />
                    </Elements>
                )}
            </Modal>
        </div>
    );
};

export default MakePayment;
