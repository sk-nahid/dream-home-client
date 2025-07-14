import useAuth from "../../Hooks/useAuth";
import Loading from "../SharedComponents/Loading";

const UserProfile = ({profile}) => {



  const {name, email,imageUrl}= profile

  return (
    <div className="max-w-xl mx-auto bg-base-100 rounded-lg shadow-md p-6 space-y-4">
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

      
        <div className="bg-gray-50 rounded-lg p-4 border border-base-200 space-y-2">
          <h3 className="text-lg font-semibold text-primary">Rented Apartment Info</h3>
          <p><span className="font-medium">Floor:</span> N/A</p>
          <p><span className="font-medium">Block:</span> N/A</p>
          <p><span className="font-medium">Apartment No:</span> N/A</p>
          <p><span className="font-medium">Rent:</span> N/A</p>
          
          
        </div>
      
        <p className="text-sm text-warning text-center mt-4">No active apartment agreement found.</p>
      
    </div>
  );
};

export default UserProfile;
