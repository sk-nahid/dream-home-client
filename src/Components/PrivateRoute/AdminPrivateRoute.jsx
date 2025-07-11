import React from 'react';
import { Navigate, useLocation } from 'react-router';
import useAuth from '../../Hooks/useAuth';
import Loading from '../SharedComponents/Loading';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const AdminPrivateRoute = ({ children }) => {
    const axiosSecure = useAxiosSecure();
    const { user, loading } = useAuth();
    const location = useLocation();

    // Wait for user to load
    if (loading) {
        return <Loading />;
    }

    // If user is not logged in, redirect to login
    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Fetch user data only if user exists
    const { data: userData, isLoading } = useQuery({
        queryKey: ['userData', user.email],
        enabled: !!user?.email, // Only run query if user.email exists
        queryFn: async () => {
            const result = await axiosSecure.get(`/users?email=${user.email}`);
            return result.data;
        }
    });

    // Wait for userData to load
    if (isLoading) {
        return <Loading />;
    }

    // If user is admin, render children
    if (userData && userData.role === 'admin') {
        return children;
    }

    // Otherwise, redirect to login
    return <Navigate to="/login" state={{ from: location }} replace />;
};

export default AdminPrivateRoute;