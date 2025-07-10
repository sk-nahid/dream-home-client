import React from 'react';
import Lottie from 'lottie-react';
import loading from '../../assets/loading.json';

const Loading = () => {
    return (
        <div className="flex items-center justify-center min-h-[200px] w-full">
            <Lottie animationData={loading} loop={true} style={{ width: 80, height: 80 }} />
            <span className="ml-3 text-primary text-lg font-semibold">Loading...</span>
        </div>
    );
};

export default Loading;