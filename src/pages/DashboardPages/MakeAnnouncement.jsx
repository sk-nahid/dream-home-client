import React, { useState } from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import Modal from 'react-modal';

// Set the app element for accessibility
Modal.setAppElement('#root');

const MakeAnnouncement = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    // Modal state
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

    // Fetch announcements
    const { data: announcements = [], refetch } = useQuery({
        queryKey: ['announcements'],
        queryFn: async () => {
            const res = await axiosSecure.get('/announcement');
            return res.data;
        }
    });

    // Mutation for posting announcement
    const announcementData = useMutation({
        mutationFn: async (data) => {
            const result = await axiosSecure.post('/announcement', data);
            return result.data;
        },
        onSuccess: async () => {
            toast.success('Announcement post successful');
            queryClient.invalidateQueries(['announcements']);
        },
        onError: async (error) => {
            console.log(error);
        }
    });

    // Mutation for deleting announcement
    const deleteAnnouncement = useMutation({
        mutationFn: async (id) => {
            return axiosSecure.delete(`/announcement/${id}`);
        },
        onSuccess: async () => {
            toast.success('Announcement deleted');
            queryClient.invalidateQueries(['announcements']);
        },
        onError: async (error) => {
            toast.error('Delete failed');
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const announcement = e.target.announcement.value;
        const announcementInfo = {
            title,
            announcement,
            postAt: new Date(),
        };
        announcementData.mutate(announcementInfo);
        e.target.reset();
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteAnnouncement.mutate(id)
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            }
        });
    };

    const handleView = (announcement) => {
        setSelectedAnnouncement(announcement);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setSelectedAnnouncement(null);
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-base-300 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Make Announcement</h2>
            <form onSubmit={handleSubmit} className="space-y-4 mb-8">
                <div>
                    <label className="block mb-1 font-medium">Title</label>
                    <input
                        type="text"
                        name="title"
                        className="input input-bordered w-full"
                        placeholder="Enter title"
                        required
                    />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Announcement</label>
                    <textarea
                        name="announcement"
                        className="textarea textarea-bordered w-full"
                        placeholder="Write your announcement"
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary w-full">
                    Submit
                </button>
            </form>

            <h3 className="text-xl font-semibold mb-2">Announcements</h3>
            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {announcements.length === 0 && (
                            <tr>
                                <td colSpan={2} className="text-center text-gray-400">No announcements found.</td>
                            </tr>
                        )}
                        {announcements.map((a) => (
                            <tr key={a._id}>
                                <td>{a.title}</td>
                                <td className="flex gap-2 justify-center">
                                    <button
                                        className="btn btn-sm btn-info"
                                        onClick={() => handleView(a)}
                                    >
                                        View Details
                                    </button>
                                    <button
                                        className="btn btn-sm btn-error"
                                        onClick={() => handleDelete(a._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <ToastContainer />

            {/* Modal for viewing details */}
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Announcement Details"
                className="bg-white rounded-lg shadow-lg max-w-lg mx-auto mt-32 p-6 outline-none"
                overlayClassName="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            >
                <h2 className="text-xl font-bold mb-2">{selectedAnnouncement?.title}</h2>
                <p className="mb-4">{selectedAnnouncement?.announcement}</p>
                <button
                    className="btn btn-primary"
                    onClick={closeModal}
                >
                    Close
                </button>
            </Modal>
        </div>
    );
};

export default MakeAnnouncement;