// app/page.tsx

'use client';

import { useState, useEffect } from 'react';
import DashboardCard from '@/components/DashboardCard';
import SalesChart from '@/components/SalesChart';

export default function HomePage() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState({ value: 1234, label: 'Sales' });

    useEffect(() => {
        // Simulate a data fetch
        const fetchData = async () => {
            await new Promise(resolve => setTimeout(resolve, 2000));
            setLoading(false);
        };

        fetchData();
    }, []);

    return (
        <div className="min-h-screen p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard title="Total Sales" loading={loading}>
                    <p className="text-4xl font-bold text-gray-900">{data.value}</p>
                    <p className="text-sm text-gray-500">{data.label}</p>
                </DashboardCard>

                <DashboardCard title="New Users" loading={loading}>
                    <p className="text-4xl font-bold text-green-600">87</p>
                    <p className="text-sm text-gray-500">since last week</p>
                </DashboardCard>

                <DashboardCard title="Impressions" loading={loading}>
                    <p className="text-4xl font-bold text-purple-600">9.5K</p>
                    <p className="text-sm text-gray-500">last 24 hours</p>
                </DashboardCard>

                <DashboardCard title="Customers" loading={loading}>
                    <p className="text-4xl font-bold text-blue-600">222</p>
                    <p className="text-sm text-gray-500">last 12 hours</p>
                </DashboardCard>

                <div className="col-span-full">
                    <DashboardCard title="Sales Chart" loading={loading}>
                        <SalesChart />
                    </DashboardCard>
                </div>
            </div>
        </div>
        
    );
}