import React from 'react';

const LoadingEffect = () => {
    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
            <div className="w-12 h-12 border-4 border-yellow-500 border-t-white rounded-full animate-spin"></div>
        </div>
    );
}

export default LoadingEffect;
