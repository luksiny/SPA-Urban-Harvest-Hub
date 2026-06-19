import React from 'react';

const AdminDashboard = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-eco-green-900 mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-eco-green-600">
                    <h3 className="text-gray-500 text-sm">Total Users</h3>
                    <p className="text-2xl font-bold">1,234</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-600">
                    <h3 className="text-gray-500 text-sm">active Workshops</h3>
                    <p className="text-2xl font-bold">12</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-600">
                    <h3 className="text-gray-500 text-sm">Pending Reviews</h3>
                    <p className="text-2xl font-bold">5</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                <div className="flex space-x-4">
                    <button className="bg-eco-green-600 text-white px-4 py-2 rounded-lg hover:bg-eco-green-700">Add Workshop</button>
                    <button className="bg-eco-green-600 text-white px-4 py-2 rounded-lg hover:bg-eco-green-700">Manage Users</button>
                    <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">System Settings</button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
