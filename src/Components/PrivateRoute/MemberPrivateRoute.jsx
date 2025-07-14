import React from 'react';
import { Navigate, useLocation } from 'react-router-dom'; // use `react-router-dom`, not `react-router`
import useAuth from '../../Hooks/useAuth';
import Loading from '../SharedComponents/Loading';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const MemberPrivateRoute = ({ children }) => {
    const axiosSecure = useAxiosSecure();
    const { user, loading,logOut } = useAuth();
    const location = useLocation();

    // Always call hooks — conditionally enable query
    const { data: userData, isLoading } = useQuery({
        queryKey: ['userData', user?.email],
        enabled: !!user?.email, // only triggers query if email exists
        queryFn: async () => {
            const result = await axiosSecure.get(`/users?email=${user.email}`);
            return result.data;
        }
    });

    if (loading || isLoading) {
        return <Loading />;
    }

    if (!user) {

        return <Navigate to="/login" state={location.pathname} replace />;
    }

    if (userData?.role === 'member') {
        return children;
    }
    logOut()
    return <Navigate to="/login" state={location.pathname} replace />;
};

export default MemberPrivateRoute;
