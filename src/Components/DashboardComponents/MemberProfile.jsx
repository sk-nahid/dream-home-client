import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const MemberProfile = ({ profile }) => {
  const axiosSecure = useAxiosSecure();

  const { data: memberData = [] } = useQuery({
    queryKey: ['memberData', profile.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/agreements?email=${profile.email}`);
      return res.data;
    },
    enabled: !!profile?.email,
  });

  const { name, email, imageUrl } = profile;
  const agreement = memberData[0]; // Assuming only one active agreement per member

  return (
    <div className="max-w-xl mx-auto bg-base-100 rounded-lg shadow-md  p-6 space-y-4">
      {/* User Info */}
      <div className="text-center">
        <div className="avatar mb-4">
          <div className="w-24 rounded-full mx-auto ring ring-primary ring-offset-base-100 ring-offset-2">
            <img src={imageUrl || "/default-profile.png"} alt="User" />
          </div>
        </div>
        <h2 className="text-xl font-semibold text-primary">{name || "Unknown User"}</h2>
        <p className="text-sm text-gray-500">{email || "No email provided"}</p>
      </div>

      {/* Rented Apartment Info */}
      {agreement ? (
        <div className="bg-base-300 text-accent-content rounded-lg p-4 border border-base-200 space-y-2">
          <h3 className="text-lg font-semibold text-accent">Rented Apartment Info</h3>
          <p><span className="font-medium ">Floor:</span> {agreement.floor}</p>
          <p><span className="font-medium ">Block:</span> {agreement.block}</p>
          <p><span className="font-medium ">Apartment No:</span> {agreement.apartmentNo}</p>
          <p><span className="font-medium ">Rent:</span> ${agreement.rentUSD}</p>
          <p>
            <span className="font-medium">Agreement Accepted:</span>{' '}
            {new Date(agreement.createAt).toLocaleDateString()}
          </p>
          <p>
            <span className="font-medium">Payment Status:</span>{' '}
            <span className={`badge ${agreement.paymentStatus === 'paid' ? 'badge-success' : 'badge-ghost'}`}>
              {agreement.paymentStatus}
            </span>
          </p>
        </div>
      ) : (
        <p className="text-sm text-warning text-center mt-4">No active apartment agreement found.</p>
      )}
    </div>
  );
};

export default MemberProfile;
