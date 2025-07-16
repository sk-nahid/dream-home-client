import React from "react";
import { Link } from "react-router";
import { FaLock } from "react-icons/fa";

const Forbidden = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <div className="text-center space-y-6">
        <FaLock className="text-warning text-6xl mx-auto" />
        <h1 className="text-4xl font-bold text-error">403 - Forbidden</h1>
        <p className="text-gray-500 max-w-md mx-auto">
          You do not have permission to access this page.
        </p>
        <Link to="/" className="btn btn-warning mt-4">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default Forbidden;
