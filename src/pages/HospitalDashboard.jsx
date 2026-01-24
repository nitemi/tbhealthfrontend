import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import dashboardService from '../services/dashboardService';
import authService from '../services/authService';

const HospitalDashboard = () => {
    const [summary, setSummary] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [chatOpen, setChatOpen] = useState(false);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch logged in user info
                const userData = await authService.getMe();
                setUser(userData);

                // Fetch dashboard summary
                const [summaryData, activities] = await Promise.all([
                    dashboardService.getSummary(),
                    dashboardService.getActivity()
                ]);

                setSummary({
                    ...summaryData,
                    recentActivity: activities
                });
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                // Fallback for demo if API fails or returns no data
                setSummary({
                    totalCollections: 15200000,
                    totalPatients: 1500,
                    pendingPayments: 1200000,
                    failedDebits: 10000,
                    recentActivity: [
                        { type: 'payment', title: 'Payment Received', amount: 125000, subtitle: 'From Ade Salako - Invoice #INV-001', time: '2 mins ago' },
                        { type: 'patient', title: 'New Patient Registered', subtitle: 'Daniel Ayodeji joined the platform', time: '15 mins ago' },
                        { type: 'failed', title: 'Payment Failed', amount: 65000, subtitle: 'From Yemi Best - Insufficient funds', time: '1 hour ago' },
                        { type: 'invoice', title: 'Invoice Generated', amount: 5000, subtitle: 'For Kafayat Adigun - Lab test', time: '2 hours ago' },
                    ]
                });
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Welcome, {user?.hospitalName || 'Crystal Specialist Hospital'}
                </h1>
                <p className="text-gray-500 mt-1 font-medium">Here is what is happening with your payments today</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                {/* Card 1: Total Collections */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#Eafbf6] flex items-center justify-center text-brandGreen">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="5" width="20" height="14" rx="2" />
                                <line x1="2" y1="10" x2="22" y2="10" />
                            </svg>
                        </div>
                        <span className="bg-[#Eafbf6] text-brandGreen text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                            +12.5%
                        </span>
                    </div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Total Collections</p>
                    <h3 className="text-2xl font-extrabold text-gray-900">
                        ₦ {summary?.totalCollections?.toLocaleString() || '15.2M'}
                    </h3>
                </div>

                {/* Card 2: Total Patients */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                <circle cx="9" cy="7" r="4"></circle>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                            </svg>
                        </div>
                        <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                            Stable
                        </span>
                    </div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Total Patients</p>
                    <h3 className="text-2xl font-extrabold text-gray-900">
                        {summary?.totalPatients?.toLocaleString() || '1,500'}
                    </h3>
                </div>

                {/* Card 3: Pending Payments */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-500">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                        </div>
                    </div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Pending Payments</p>
                    <h3 className="text-2xl font-extrabold text-gray-900">
                        ₦ {summary?.pendingPayments?.toLocaleString() || '1.2M'}
                    </h3>
                </div>

                {/* Card 4: Failed Debits */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="12" y1="8" x2="12" y2="12"></line>
                                <line x1="12" y1="16" x2="12.01" y2="16"></line>
                            </svg>
                        </div>
                    </div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Failed Debits</p>
                    <h3 className="text-2xl font-extrabold text-gray-900">
                        ₦ {summary?.failedDebits?.toLocaleString() || '10K'}
                    </h3>
                </div>
            </div>

            <div className="flex flex-col xl:flex-row gap-8">
                {/* Recent Activity */}
                <div className="flex-grow bg-white p-8 rounded-3xl shadow-sm border border-gray-100 xl:w-2/3">
                    <div className="mb-8 flex justify-between items-center">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
                            <p className="text-sm text-gray-500 font-medium tracking-tight">Real-time updates from your hospital</p>
                        </div>
                        <Link to="/dashboard/payments" className="text-brandGreen text-sm font-bold hover:underline">View All</Link>
                    </div>

                    <div className="space-y-8">
                        {(summary?.recentActivity || []).map((activity, index) => (
                            <div key={index} className="flex items-start gap-5 group">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 ${activity.type === 'payment' || activity.type === 'collection' ? 'bg-[#Eafbf6] text-brandGreen' :
                                        activity.type === 'patient' || activity.type === 'mandate' ? 'bg-blue-50 text-blue-500' :
                                            activity.status === 'failed' || activity.type === 'failed' ? 'bg-red-50 text-red-500' : 'bg-orange-50 text-orange-500'
                                    }`}>
                                    {(activity.type === 'payment' || activity.type === 'collection') && <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>}
                                    {activity.type === 'patient' && <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>}
                                    {activity.type === 'mandate' && <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>}
                                    {(activity.status === 'failed' || activity.type === 'failed') && <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>}
                                    {activity.type === 'invoice' && <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>}
                                </div>
                                <div className="flex-grow border-b border-gray-50 pb-5 group-last:border-none">
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="text-[#1E293B] font-bold">{activity.title || activity.description}</h4>
                                        <div className="text-right">
                                            {activity.amount && <span className={`font-extrabold ${activity.status === 'failed' || activity.type === 'failed' ? 'text-red-500' : 'text-[#1E293B]'}`}>₦{activity.amount.toLocaleString()}</span>}
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{activity.time || new Date(activity.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-500 font-medium">{activity.subtitle || activity.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="xl:w-1/3">
                    <h3 className="text-lg font-bold text-gray-900 mb-8">Quick Actions</h3>

                    <div className="space-y-4">
                        {/* Action 1 */}
                        <Link to="/dashboard/invoices" className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:border-brandGreen hover:shadow-md transition-all group">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[#Eafbf6] flex items-center justify-center text-brandGreen group-hover:scale-110 transition-transform">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="12" y1="1" x2="12" y2="23"></line>
                                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-gray-900 font-bold text-sm">View Invoices</h4>
                                    <p className="text-xs text-gray-400 font-medium">Track all payments</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-[#Eafbf6] transition-colors">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-brandGreen group-hover:translate-x-1 transition-all">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                        </Link>

                        {/* Action 2 */}
                        <Link to="/dashboard/new-patient" className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:border-blue-500 hover:shadow-md transition-all group">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="8.5" cy="7" r="4"></circle>
                                        <line x1="20" y1="8" x2="20" y2="14"></line>
                                        <line x1="23" y1="11" x2="17" y2="11"></line>
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-gray-900 font-bold text-sm">Add Patient</h4>
                                    <p className="text-xs text-gray-400 font-medium">Register new patient</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                        </Link>

                        {/* Action 3 */}
                        <Link to="/dashboard/send-invoice" className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:border-brandGreen hover:shadow-md transition-all group">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[#Eafbf6] flex items-center justify-center text-brandGreen group-hover:scale-110 transition-transform">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                        <polyline points="14 2 14 8 20 8"></polyline>
                                        <line x1="12" y1="18" x2="12" y2="12"></line>
                                        <line x1="9" y1="15" x2="15" y2="15"></line>
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-gray-900 font-bold text-sm">Create Invoice</h4>
                                    <p className="text-xs text-gray-400 font-medium">Generate new invoice</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-[#Eafbf6] transition-colors">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-brandGreen group-hover:translate-x-1 transition-all">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </div>
                        </Link>
                    </div>

                    <div className="mt-8 bg-[#1E293B] p-8 rounded-[2rem] text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h4 className="text-xl font-bold mb-2">Need Help?</h4>
                            <p className="text-gray-400 text-sm mb-6 font-medium">Our support team is available 24/7 to assist you with any issues.</p>
                            <button
                                onClick={() => setChatOpen(true)}
                                className="inline-block bg-[#0D9488] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#0F766E] transition-colors">
                                Chat with Support
                            </button>
                        </div>
                        <svg className="absolute top-0 right-0 opacity-10" width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" /></svg>
                    </div>
                </div>
            </div>

            {/* Chat Widget */}
            {chatOpen && (
                <div className="fixed bottom-6 left-6 z-50 w-full max-w-[380px] h-[500px] animate-in slide-in-from-left-4 duration-300">
                    <div className="bg-white w-full h-full rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
                        {/* Chat Header */}
                        <div className="bg-[#1E293B] p-4 flex justify-between items-center text-white">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                                <h3 className="font-bold">Support Chat</h3>
                            </div>
                            <button onClick={() => setChatOpen(false)} className="text-gray-400 hover:text-white">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                        </div>

                        {/* Chat Body */}
                        <div className="flex-grow p-4 bg-gray-50 overflow-y-auto space-y-4">
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-brandGreen flex items-center justify-center text-white text-xs font-bold">TB</div>
                                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-gray-700 max-w-[80%]">
                                    Hello! How can we help you today?
                                </div>
                            </div>
                        </div>

                        {/* Chat Input */}
                        <div className="p-4 bg-white border-t border-gray-100">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Type your message..."
                                    className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brandGreen text-sm"
                                />
                                <button className="bg-brandGreen text-white p-2 rounded-lg hover:bg-opacity-90">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
};

export default HospitalDashboard;
