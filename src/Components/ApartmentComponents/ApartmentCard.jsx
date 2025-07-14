import React from "react";
import { FaBed, FaBath, FaCar, FaCouch, FaRulerCombined, FaRegCalendarAlt, FaDoorOpen, FaEye } from "react-icons/fa";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, ToastContainer } from "react-toastify";
import useAuth from "../../Hooks/useAuth";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const ApartmentCard = ({ apartment }) => {
    const queryClient = useQueryClient();
    const axiosSecure = useAxiosSecure()
    const navigate = useNavigate()
    const { user, loading } = useAuth()
    const {
        apartmentNo,
        block,
        floor,
        beds,
        baths,
        balcony,
        furnished,
        facing,
        size,
        sqft,
        rentUSD,
        parkingAvailable,
        available,
        image,
        description,
        listedDate,
        _id,
    } = apartment;



    const mutation = useMutation({
        mutationFn: async (data) => {
            const result = await axiosSecure.post('/agreements', data)
            return result.data
        },
        onSuccess: async (res) => {

            await toast.success('Agreement request accepted')
            console.log(res.data)
            //update available status
            const updateStatus = { available: false }
            mutationStatus.mutate(updateStatus)

        },
        onError: (error) => {
            console.log(error)
            toast.error(error.response.data.error)
        }
    })
    const mutationStatus = useMutation({
        mutationFn: async (data) => {
            const result = await axiosSecure.patch(`/apartments/${_id}`, data);
            console.log(result.data)
            return result.data
        },
        onSuccess: () => {
            console.log('hello done')

            queryClient.invalidateQueries({ queryKey: ['apartment'] }); // refetch apartments
        },
        onError: (error) => {
            console.log(error.message)
        }
    })

    const handleAgreement = (apartment) => {


        if (!user) {
            console.log('hit')
            navigate("/login");
            return;
        }
        const { rentUSD, apartmentNo, block, floor, _id } = apartment;
        const agreementData = {
            rentUSD,
            apartmentNo,
            block,
            floor,
            apartmentID: _id,
            email: user.email,
            name: user.displayName,
            status: 'pending'
        };
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "info",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Request!"
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Agreement Request sent",
                    text: "Your request has been done.",
                    icon: "success"
                });
                mutation.mutate(agreementData)
            }
        });
        
    }

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <img
                src={image}
                alt={`Apartment ${apartmentNo}`}
                className="h-48 w-full object-cover"
            />
            <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-semibold flex items-center gap-2">
                        <FaDoorOpen className="text-primary" /> Block {block} - Apt {apartmentNo}
                    </span>
                    <span
                        className={`px-2 py-1 text-xs rounded ${available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                            }`}
                    >
                        {available ? "Available" : "Not Available"}
                    </span>
                </div>
                <p className="text-gray-600 mb-2 flex items-center gap-2">
                    <FaEye className="text-primary" /> {description}
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                    <div className="flex items-center gap-1">
                        <FaRegCalendarAlt /> Floor: <span className="font-medium">{floor}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaRulerCombined /> Facing: <span className="font-medium">{facing}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaBed /> Beds: <span className="font-medium">{beds}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaBath /> Baths: <span className="font-medium">{baths}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaDoorOpen /> Balcony: <span className="font-medium">{balcony}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaCouch /> Furnished: <span className="font-medium">{furnished ? "Yes" : "No"}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaCar /> Parking: <span className="font-medium">{parkingAvailable ? "Yes" : "No"}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaRulerCombined /> Size: <span className="font-medium">{size} ({sqft} sqft)</span>
                    </div>
                </div>
                <div className="flex justify-between items-center mt-auto">
                    <span className="text-xl font-bold text-primary">${rentUSD}/mo</span>
                    <button
                        onClick={() => handleAgreement(apartment)}
                        className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                        disabled={!available}
                    >
                        Agreement
                    </button>
                </div>
                <div className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                    <FaRegCalendarAlt /> Listed: {listedDate}
                </div>
            </div>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default ApartmentCard;