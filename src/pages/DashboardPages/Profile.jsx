import React from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import useAuth from '../../Hooks/useAuth';
import UserProfile from '../../Components/DashboardComponents/UserProfile';
import Loading from '../../Components/SharedComponents/Loading';
import AdminProfile from '../../Components/DashboardComponents/AdminProfile';
import MemberProfile from '../../Components/DashboardComponents/MemberProfile';

const Profile = () => {
    const asxiosSecure = useAxiosSecure()
    const { user, loading } = useAuth();
    const { data:profile, error, isLoading } = useQuery({
        queryKey: ['userRole'],
        enabled:!!user?.email,
        queryFn: async () => {
            const result = await asxiosSecure.get(`/users?email=${user.email}`);
            return result.data

        }
    })
    if (error) {
        console.log(error)
    }
    console.log(profile)
    if (isLoading) {
        return <Loading></Loading>
    }
    


    if (profile?.role === 'user') {
        return <UserProfile profile={profile}></UserProfile>
    }
    if (profile?.role === 'member') {
        return <MemberProfile profile={profile}></MemberProfile>
    }
    if (profile?.role === 'admin') {
        return (
            <div>
                

                <AdminProfile profile={profile}></AdminProfile>
            </div>
        )
    }
    
};

export default Profile;