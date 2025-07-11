import React from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import Loading from '../../Components/SharedComponents/Loading';
import { FaBullhorn, FaCalendarAlt } from 'react-icons/fa';

const Announcement = () => {
    const axiosSecure = useAxiosSecure();
    const { data: announcements = [], isLoading } = useQuery({
        queryKey: ['announcement'],
        queryFn: async () => {
            const result = await axiosSecure.get('/announcement');
            return result.data;
        }
    });

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="max-w-3xl mx-auto py-12 px-4">
            <h2 className="text-3xl font-bold text-primary mb-8 flex items-center gap-2">
                <FaBullhorn className="text-2xl text-primary" /> Announcements
            </h2>
            {announcements.length === 0 ? (
                <div className="text-center text-gray-400 py-16 text-lg">
                    No announcements available.
                </div>
            ) : (
                <div className="space-y-6">
                    {announcements.map((a) => (
                        <div
                            key={a._id}
                            className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary hover:shadow-lg transition"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-xl font-semibold text-primary">{a.title}</h3>
                                <span className="flex items-center gap-1 text-gray-400 text-sm">
                                    <FaCalendarAlt />{" "}
                                    {a.postAt
                                        ? new Date(a.postAt).toLocaleDateString()
                                        : ""}
                                </span>
                            </div>
                            <p className="text-gray-700">{a.announcement}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Announcement;