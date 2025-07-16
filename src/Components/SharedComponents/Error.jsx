import React from "react";
import { Link } from "react-router";
import { FaExclamationTriangle } from "react-icons/fa";

const Error = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <div className="text-center space-y-6">
        <FaExclamationTriangle className="text-primary text-6xl mx-auto" />
        <h1 className="text-4xl font-bold text-error">404 - Page Not Found</h1>
        <p className="text-gray-500 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="btn btn-primary mt-4"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Error;
