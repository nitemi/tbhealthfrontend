import React, { useState } from 'react';
import SuperAdminLayout from '../components/SuperAdminLayout';

const SuperAdminHospitals = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const hospitals = [
        { id: 'HSP-001', name: 'Crystal Specialist Hospital', state: 'Lagos', email: 'admin@crystalhsp.com', status: 'Verified', volume: '₦ 45M', registered: '12 Jan 2026' },
        { id: 'HSP-002', name: 'Federal Medical Center', state: 'Abuja', email: 'contact@fmcabuja.gov.ng', status: 'Pending', volume: '₦ 0', registered: '15 Jan 2026' },
        { id: 'HSP-003', name: 'General Hospital Gbagada', state: 'Lagos', email: 'info@ghgbagada.lg.gov', status: 'Verified', volume: '₦ 12M', registered: '08 Jan 2026' },
        { id: 'HSP-004', name: 'St. Nicholas Hospital', state: 'Lagos', email: 'info@stnicholas.com', status: 'Suspended', volume: '₦ 2.4M', registered: '01 Jan 2026' },
        { id: 'HSP-005', name: 'Eko Hospital', state: 'Lagos', email: 'operations@ekohospital.com', status: 'Verified', volume: '₦ 89M', registered: '20 Dec 2025' },
    ];

    return (
        <SuperAdminLayout>
            <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Hospital Directory</h1>
                    <p className="text-gray-500 font-medium tracking-tight">Manage and verify all medical facilities on the platform</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-5 py-2.5 bg-[#25A986] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#25A986]/20 transition-all hover:scale-105">Export Directory</button>
                    <button className="px-5 py-2.5 bg-[#1E293B] text-white rounded-xl text-sm font-bold shadow-lg shadow-gray-200 transition-all hover:scale-105">Add Custom Hospital</button>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm mb-8 flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                    </span>
                    <input
                        type="text"
                        placeholder="Search hospitals by name, ID or email..."
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#25A986] text-sm font-medium"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <select className="px-6 py-3 bg-gray-50 border-none rounded-2xl text-sm font-bold text-gray-600 focus:ring-2 focus:ring-[#25A986]">
                        <option>All Statuses</option>
                        <option>Verified</option>
                        <option>Pending</option>
                        <option>Suspended</option>
                    </select>
                    <select className="px-6 py-3 bg-gray-50 border-none rounded-2xl text-sm font-bold text-gray-600 focus:ring-2 focus:ring-[#25A986]">
                        <option>All Locations</option>
                        <option>Lagos</option>
                        <option>Abuja</option>
                        <option>Port Harcourt</option>
                    </select>
                </div>
            </div>

            {/* Hospitals Table */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[#F8FAFC] text-gray-400 text-[10px] uppercase font-black tracking-widest border-b border-gray-100">
                            <th className="px-8 py-5">Hospital info</th>
                            <th className="px-8 py-5">Location</th>
                            <th className="px-8 py-5">Volume (NGN)</th>
                            <th className="px-8 py-5 text-center">Verification Status</th>
                            <th className="px-8 py-5">Registration Date</th>
                            <th className="px-8 py-5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {hospitals.map((hsp) => (
                            <tr key={hsp.id} className="hover:bg-[#F8FAFC]/50 transition-all duration-200 group">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-500 font-black text-xs uppercase group-hover:bg-[#25A986] group-hover:text-white transition-all transform group-hover:rotate-6">
                                            {hsp.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-[15px]">{hsp.name}</p>
                                            <p className="text-xs text-gray-400 font-medium">{hsp.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-sm font-bold text-gray-500">{hsp.state}</td>
                                <td className="px-8 py-6">
                                    <p className="font-black text-gray-900 text-sm">{hsp.volume}</p>
                                </td>
                                <td className="px-8 py-6 text-center">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${hsp.status === 'Verified' ? 'bg-green-100 text-green-700' :
                                            hsp.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {hsp.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-sm font-medium text-gray-400">{hsp.registered}</td>
                                <td className="px-8 py-6 text-right relative">
                                    <button className="p-2.5 bg-gray-50 hover:bg-white rounded-xl transition-all text-gray-400 hover:text-[#25A986] border border-transparent hover:border-gray-100">
                                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-between items-center text-sm font-bold text-gray-400 px-4">
                <p>Showing 1-5 of 542 entries</p>
                <div className="flex gap-2">
                    <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-300 cursor-not-allowed">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#25A986] text-white shadow-lg shadow-[#25A986]/20">1</button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 hover:bg-gray-50 transition-colors">2</button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 hover:bg-gray-50 transition-colors">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </div>
            </div>
        </SuperAdminLayout>
    );
};

export default SuperAdminHospitals;
