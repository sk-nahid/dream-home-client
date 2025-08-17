import React from 'react';

const CouponsForm = ({ isOpen, onClose, onSubmit }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const code = e.target.code.value;
        const percentage = e.target.percentage.value;
        const description = e.target.description.value;
        onSubmit({ code, percentage, description,valid:true , createAt: new Date() });
        onClose();
        e.target.reset();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-base-300 rounded-lg shadow-lg p-8 w-full max-w-md relative">
                <button
                    className="absolute top-2 right-2 text-xl font-bold text-gray-500 hover:text-gray-800"
                    onClick={onClose}
                    aria-label="Close"
                >
                    &times;
                </button>
                <h2 className="text-2xl font-bold mb-4">Add Coupon</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-1 font-medium">Coupon Code</label>
                        <input
                            type="text"
                            name="code"
                            className="input input-bordered w-full"
                            placeholder="Enter coupon code"
                            required
                        />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Discount Percentage</label>
                        <input
                            type="number"
                            name="percentage"
                            className="input input-bordered w-full"
                            placeholder="Enter discount percentage"
                            min="1"
                            max="100"
                            required
                        />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Description</label>
                        <textarea
                            name="description"
                            className="textarea textarea-bordered w-full"
                            placeholder="Enter coupon description"
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-full">
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CouponsForm;