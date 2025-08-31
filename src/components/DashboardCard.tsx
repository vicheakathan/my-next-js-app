// components/DashboardCard.tsx

import React from 'react';

interface DashboardCardProps {
    title: string;
    loading: boolean;
    children: React.ReactNode;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, loading, children }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">{title}</h3>
            {loading ? (
                <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>

            ) : (
                children
            )}
        </div>

    );
};

export default DashboardCard;