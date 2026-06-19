import React from 'react';

const UserDashboard = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-eco-green-900 mb-6">My Dashboard</h1>
            <div className="grid gap-6 md:grid-cols-2">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold mb-4">Upcoming Bookings</h2>
                    <p className="text-gray-500">No upcoming workshops booked.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold mb-4">Active Subscriptions</h2>
                    <p className="text-gray-500">You have no active subscription boxes.</p>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
