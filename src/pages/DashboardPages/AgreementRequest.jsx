import React, { useState } from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from '../../Components/SharedComponents/Loading';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import useAuth from '../../Hooks/useAuth';
import Swal from 'sweetalert2';

const AgreementRequest = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient()
    // const [status, setStatus]=useState('')
    const { user } = useAuth()

    const { data: agreementsData, isLoading } = useQuery({
        queryKey: ['agreements'],
        queryFn: async () => {
            const result = await axiosSecure.get('/agreements?status=pending ');
            return result.data
        }
    })

    const updateAgreement = useMutation({
        mutationFn: async ({ email, update }) => {
            const result = await axiosSecure.patch(`/agreements?email=${email}`, update);
            return result.data
        },
        onSuccess: async () => {
            
            Swal.fire({
                    title: "done!",
                    text: "updated successful.",
                    icon: "success"
                });
            queryClient.invalidateQueries({ queryKey: ['agreements'] })
            
        },
        onError: async (error) => {
            console.log(error);
        }
    })
    if (isLoading) {
        return <Loading></Loading>
    }


    const onAccept = (email) => {
        
        const update = { status: 'checked' };

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, accept it!"
        }).then((result) => {
            if (result.isConfirmed) {
                updateAgreement.mutate({ email, update });
            }
        });

        
    }
    const onReject = (email, id) => {

        const update = { status: 'rejected', id };
        
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
               
                updateAgreement.mutate({ email, update });
            }
        });

    }

    

    return (
        <div className="w-full overflow-x-auto">
            <div className="hidden md:grid grid-cols-8 gap-4 bg-base-200 p-3 rounded-t-lg font-semibold text-sm text-gray-700">
                <span>Name</span>
                <span>Email</span>
                <span>Floor</span>
                <span>Block</span>
                <span>Room</span>
                <span>Rent</span>
                <span>Date</span>
                <span>Actions</span>
            </div>

            {agreementsData?.map((item) => (
                <div
                    key={item._id}
                    className="grid md:grid-cols-8 grid-cols-1 gap-2 md:gap-4 items-center bg-base-300 p-4 md:border-b my-4 md:my-0 text-center md:text-left"
                >
                    {/* Name */}
                    <div>
                        <span className="md:hidden font-medium">Name: </span>
                        {item.name}
                    </div>

                    {/* Email */}
                    <div className="break-words">
                        <span className="md:hidden font-medium">Email: </span>
                        {item.email}
                    </div>

                    {/* Floor */}
                    <div>
                        <span className="md:hidden font-medium">Floor: </span>
                        {item.floor}
                    </div>

                    {/* Block */}
                    <div>
                        <span className="md:hidden font-medium">Block: </span>
                        {item.block}
                    </div>

                    {/* Apartment No */}
                    <div>
                        <span className="md:hidden font-medium">Room: </span>
                        {item.apartmentNo}
                    </div>

                    {/* Rent */}
                    <div>
                        <span className="md:hidden font-medium">Rent: </span>
                        ${item.rentUSD}
                    </div>

                    {/* Date */}
                    <div>
                        <span className="md:hidden font-medium">Date: </span>
                        {new Date(item.createAt).toLocaleDateString()}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 justify-center md:justify-center">
                        <button
                            onClick={() => onAccept(item.email)}
                            className="btn btn-xs btn-success"
                            title="Accept"
                        >
                            <FaCheck />
                        </button>
                        <button
                            onClick={() => onReject(item.email, item.apartmentID)}
                            className="btn btn-xs btn-error"
                            title="Reject"
                        >
                            <FaTimes />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AgreementRequest;