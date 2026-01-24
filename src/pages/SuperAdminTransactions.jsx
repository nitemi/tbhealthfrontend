import React, { useState } from 'react';
import SuperAdminLayout from '../components/SuperAdminLayout';

const SuperAdminTransactions = () => {
    const transactions = [
        { id: 'TXN-9821', hospital: 'Crystal Specialist', amount: 150000, fee: 2350, date: 'Today, 14:20', status: 'Settled', method: 'Card' },
        { id: 'TXN-9820', hospital: 'Federal Medical Center', amount: 45000, fee: 775, date: 'Today, 13:45', status: 'Pending', method: 'Transfer' },
        { id: 'TXN-9819', hospital: 'General Hospital Gbagada', amount: 12000, fee: 280, date: 'Today, 11:10', status: 'Settled', method: 'Card' },
        { id: 'TXN-9818', hospital: 'St. Nicholas Hospital', amount: 250000, fee: 3850, date: 'Yesterday', status: 'Settled', method: 'Card' },
        { id: 'TXN-9817', hospital: 'Eko Hospital', amount: 65000, fee: 1075, date: 'Yesterday', status: 'Failed', method: 'Transfer' },
    ];

    return (
        <SuperAdminLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Global Transactions</h1>
                <p className="text-gray-500 font-medium">Real-time platform-wide settlement monitoring</p>
            </div>

            {/* Transaction Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-[#1E293B] p-8 rounded-[2rem] text-white">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#25A986] mb-2">Total Volume (24h)</p>
                    <h2 className="text-3xl font-black">₦ 12.8M</h2>
                    <div className="mt-4 flex items-center gap-2">
                        <span className="text-green-400 text-xs font-bold">+12.4%</span>
                        <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Vs Yesterday</span>
                    </div>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#25A986] mb-2">Platform Fees (24h)</p>
                    <h2 className="text-3xl font-black text-gray-900">₦ 842,500</h2>
                    <div className="mt-4 flex items-center gap-2">
                        <span className="text-green-500 text-xs font-bold">+5.2%</span>
                        <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Growth Rate</span>
                    </div>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <p className="text-[10px] font-black uppercase tracking-widest text-red-500 mb-2">Failed Trans (24h)</p>
                    <h2 className="text-3xl font-black text-gray-900">14</h2>
                    <p className="mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">0.8% failure rate</p>
                </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-[#F8FAFC]/50">
                    <h3 className="text-xl font-bold text-gray-900">All Transactions</h3>
                    <div className="flex gap-4">
                        <button className="px-4 py-2 text-xs font-black uppercase tracking-widest text-[#25A986] bg-[#EAFBF6] rounded-xl">Refresh Feed</button>
                        <button className="px-4 py-2 text-xs font-black uppercase tracking-widest text-gray-500 bg-white border border-gray-100 rounded-xl">Generate Report</button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-50">
                                <th className="px-8 py-5">Ref / ID</th>
                                <th className="px-8 py-5">Hospital</th>
                                <th className="px-8 py-5">Amount</th>
                                <th className="px-8 py-5">Fee Earned</th>
                                <th className="px-8 py-5 text-center">Status</th>
                                <th className="px-8 py-5">Method</th>
                                <th className="px-8 py-5 text-right">Date Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {transactions.map((txn) => (
                                <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-6 text-sm font-black text-gray-900">{txn.id}</td>
                                    <td className="px-8 py-6 text-sm font-bold text-gray-500">{txn.hospital}</td>
                                    <td className="px-8 py-6 text-sm font-black text-gray-900">₦{txn.amount.toLocaleString()}</td>
                                    <td className="px-8 py-6 text-sm font-extrabold text-[#25A986]">₦{txn.fee.toLocaleString()}</td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${txn.status === 'Settled' ? 'bg-green-100 text-green-700' :
                                            txn.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {txn.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 bg-gray-100 rounded-lg text-[10px] font-black uppercase text-gray-500">{txn.method}</span>
                                    </td>
                                    <td className="px-8 py-6 text-right text-xs font-bold text-gray-400">{txn.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </SuperAdminLayout>
    );
};

export default SuperAdminTransactions;
