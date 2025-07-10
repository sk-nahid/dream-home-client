import React from 'react';
import useAuth from '../../Hooks/useAuth';

const AdminProfile = (profile) => {
    
        const { user,loading } = useAuth();
console.log('profile', profile)
    if (loading) {
        return <Loading></Loading>
}
  const { displayName, email, photoURL } = user;

  return (
    <div className="max-w mx-auto bg-base-100 rounded-lg shadow-md p-6 text-center">
      <div className="avatar mb-4">
        <div className="w-24 rounded-full mx-auto ring ring-primary ring-offset-base-100 ring-offset-2">
          <img src={photoURL || "/default-profile.png"} alt="User" />
        </div>
      </div>

      <h2 className="text-xl font-semibold text-primary">{displayName || "Unknown User"}</h2>
      <p className="text-sm text-gray-500 mt-1">{email || "No email provided"}</p>
    </div>
  
    );
};

export default AdminProfile;