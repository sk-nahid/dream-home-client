import React from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from '../../Components/SharedComponents/Loading';

const ManageMembers = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient()
    const { data: users, isLoading } = useQuery({
        queryKey: ['usersData'],
        queryFn: async () => {
            const result = await axiosSecure.get(`/users/?role=member`);
            return result.data
        }
    })
    
    const removeMember = useMutation({
        mutationFn: async ({ email, changeRole }) => {
            console.log('hello hit')
            const result = axiosSecure.patch(`/users/change-role?email=${email}`,changeRole)
            return result.data
        },
        onSuccess: async () => {
            console.log('success')
            queryClient.invalidateQueries(['usersData'])
        },
        onError: async (error) => {
            console.log(error)
        }
    })

    if (isLoading) {
        return <Loading></Loading>
    }
    const onRemove = (email) => {
        const changeRole = { role:'user' }
        removeMember.mutate({email, changeRole})
    }
    console.log(users)
    return (
        <div className="w-full overflow-x-auto rounded-lg shadow">
            <table className="table table-zebra w-full">
                <thead className="bg-base-200 text-base text-gray-700">
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th className="text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users?.map((user, index) => (
                        <tr key={user._id} className="hover">
                            <td>{index + 1}</td>
                            <td>{user.name || "N/A"}</td>
                            <td>{user.email}</td>
                            <td className="text-center">
                                <button
                                    onClick={() => onRemove(user.email)}
                                    className="btn btn-xs btn-outline btn-error"
                                >
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}

                    {!users?.length && (
                        <tr>
                            <td colSpan="4" className="text-center text-gray-400 py-4">
                                No users found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ManageMembers;