import React from 'react';
import { Link, Outlet } from "react-router-dom";

const AuthLayouts = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm px-4 max-w-7xl mx-auto">
                <div className="flex-1">
                    <Link to="/" className="text-xl font-bold text-blue-600">
                        Dream Home
                    </Link>
                </div>
            </div>
            <Outlet></Outlet>
        </div>
    );
};

export default AuthLayouts;