import React, { useState } from 'react';
import SuperAdminLayout from '../components/SuperAdminLayout';

const SuperAdminDashboard = () => {
    // Mock global stats
    const stats = [
        { label: 'Total Transaction Volume', value: '₦ 2.4B', growth: '+15%', icon: 'volume', color: 'green' },
        { label: 'Active Hospitals', value: '542', growth: '+12', icon: 'hospital', color: 'blue' },
        { label: 'Patient Userbase', value: '1.2M', growth: '+25k', icon: 'patients', color: 'purple' },
        { label: 'Platform Revenue', value: '₦ 124M', growth: '+8%', icon: 'revenue', color: 'teal' },
    ];

    const hospitals = [
        { id: 'HSP-001', name: 'Crystal Specialist Hospital', state: 'Lagos', status: 'Verified', volume: '₦ 45M', patients: 1200 },
        { id: 'HSP-002', name: 'Federal Medical Center', state: 'Abuja', status: 'Pending', volume: '₦ 0', patients: 0 },
        { id: 'HSP-003', name: 'General Hospital Gbagada', state: 'Lagos', status: 'Verified', volume: '₦ 12M', patients: 850 },
        { id: 'HSP-004', name: 'St. Nicholas Hospital', state: 'Lagos', status: 'Suspended', volume: '₦ 2M', patients: 120 },
    ];

    return (
        <SuperAdminLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Platform Overview</h1>
                <p className="text-gray-500 font-medium">Global analytics and management console for TBHealth Pay</p>
            </div>

            {/* Platform Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl ${stat.color === 'green' ? 'bg-green-50 text-green-600' :
                                    stat.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                                        stat.color === 'purple' ? 'bg-purple-50 text-purple-600' : 'bg-teal-50 text-teal-600'
                                }`}>
                                {stat.icon === 'volume' && <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 1v22m0-22L7 6m5-5l5 5M5 21l14-14"></path></svg>}
                                {stat.icon === 'hospital' && <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v9"></path></svg>}
                                {stat.icon === 'patients' && <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>}
                                {stat.icon === 'revenue' && <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>}
                            </div>
                            <span className="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full">{stat.growth}</span>
                        </div>
                        <h2 className="text-2xl font-black text-gray-900 group-hover:scale-105 transition-transform origin-left">{stat.value}</h2>
                        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Recent Onboardings */}
                <div className="xl:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-[#F8FAFC]/50">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Hospital Management</h3>
                            <p className="text-sm text-gray-500 font-medium tracking-tight">Monitor and verify healthcare providers</p>
                        </div>
                        <button className="px-5 py-2.5 bg-[#1E293B] text-white rounded-xl text-sm font-bold shadow-lg shadow-gray-200 hover:scale-105 transition-all">View All Hospitals</button>
                    </div>

                    <div className="overflow-x-auto p-4">
                        <table className="w-full text-left border-separate border-spacing-y-3">
                            <thead>
                                <tr className="text-gray-400 text-[10px] uppercase font-black tracking-widest">
                                    <th className="px-6 py-3">Hospital Name</th>
                                    <th className="px-6 py-3">Location</th>
                                    <th className="px-6 py-3">Transactions</th>
                                    <th className="px-6 py-3 text-center">Status</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {hospitals.map((hsp) => (
                                    <tr key={hsp.id} className="bg-white hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-4 rounded-l-2xl border-y border-l border-gray-100">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs uppercase group-hover:bg-[#25A986] group-hover:text-white transition-colors">
                                                    {hsp.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900 text-sm">{hsp.name}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase">{hsp.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 border-y border-gray-100 font-medium text-gray-500 text-sm">{hsp.state}, Nigeria</td>
                                        <td className="px-6 py-4 border-y border-gray-100">
                                            <p className="font-black text-gray-900 text-sm">{hsp.volume}</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase">{hsp.patients} Patients</p>
                                        </td>
                                        <td className="px-6 py-4 border-y border-gray-100 text-center">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${hsp.status === 'Verified' ? 'bg-green-100 text-green-700' :
                                                    hsp.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {hsp.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 rounded-r-2xl border-y border-r border-gray-100 text-right">
                                            <button className="p-2 hover:bg-white rounded-lg transition-colors text-gray-400 hover:text-[#25A986]">
                                                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Platform Configuration */}
                <div className="space-y-6">
                    <div className="bg-[#1E293B] p-8 rounded-[2.5rem] text-white shadow-xl shadow-gray-200">
                        <h3 className="text-xl font-bold mb-4">Platform Settings</h3>
                        <div className="space-y-6">
                            <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Base Fee Rate</p>
                                    <p className="text-lg font-bold">1.5% + ₦100</p>
                                </div>
                                <button className="text-[#25A986] text-xs font-black uppercase hover:underline">Edit</button>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Escrow Duration</p>
                                    <p className="text-lg font-bold">24 Hours</p>
                                </div>
                                <button className="text-[#25A986] text-xs font-black uppercase hover:underline">Edit</button>
                            </div>
                        </div>
                        <button className="w-full mt-8 bg-[#25A986] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-[1.02] transition-transform shadow-lg shadow-[#25A986]/30">
                            Apply Global Updates
                        </button>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group">
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Pending Verifications</h3>
                            <p className="text-sm text-gray-500 font-medium mb-6">12 hospitals are waiting for RC documentation review.</p>
                            <button className="flex items-center gap-2 text-[#25A986] font-black uppercase tracking-widest text-xs hover:gap-3 transition-all duration-300">
                                Review Now
                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M5 12h14m-7-7l7 7-7 7"></path></svg>
                            </button>
                        </div>
                        <div className="absolute top-0 right-0 p-8 scale-150 opacity-5 group-hover:rotate-12 transition-transform duration-500">
                            <svg width="64" height="64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></svg>
                        </div>
                    </div>
                </div>
            </div>
        </SuperAdminLayout>
    );
};

export default SuperAdminDashboard;
