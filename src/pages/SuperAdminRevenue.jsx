import React from 'react';
import SuperAdminLayout from '../components/SuperAdminLayout';

const SuperAdminRevenue = () => {
    const revenueShare = [
        { label: 'Platform Commission (1.5%)', value: '₦ 84.5M', color: '#25A986' },
        { label: 'Network & Service Payouts', value: '₦ 12.2M', color: '#1E293B' },
        { label: 'Hospital Settlements (Escrow)', value: '₦ 2.31B', color: '#6366F1' },
    ];

    return (
        <SuperAdminLayout>
            <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Revenue Analytics</h1>
                    <p className="text-gray-500 font-medium">Detailed breakdown of platform earnings and disbursements</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-6 py-3 bg-white border border-gray-100 text-gray-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-sm transition-all hover:bg-gray-50">Custom Date Range</button>
                    <button className="px-6 py-3 bg-[#1E293B] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all hover:scale-105 active:scale-95">Download Tax Report</button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-10">
                {/* Total Payouts Chart (Mock) */}
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden">
                    <h3 className="text-xl font-bold text-gray-900 mb-8">Platform Earnings Growth</h3>
                    <div className="h-64 flex items-end gap-3 px-4">
                        {[40, 65, 55, 90, 80, 100, 70, 85, 95, 110, 120, 105].map((val, i) => (
                            <div key={i} className="flex-1 bg-gray-50 rounded-full flex flex-col justify-end group cursor-help relative">
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1E293B] text-white px-2 py-1 rounded text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity">₦{val}M</div>
                                <div
                                    style={{ height: `${val}%` }}
                                    className={`w-full rounded-full transition-all duration-500 group-hover:scale-y-110 origin-bottom ${i === 10 ? 'bg-[#25A986]' : 'bg-gray-200'}`}
                                ></div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 flex justify-between px-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Dec</span>
                    </div>
                </div>

                {/* Disbursement Summary */}
                <div className="space-y-6">
                    <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 mb-8 text-center md:text-left">Global Share Allocation</h3>
                        <div className="flex flex-col gap-6">
                            {revenueShare.map((share, idx) => (
                                <div key={idx} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <p className="text-sm font-bold text-gray-500 tracking-tight">{share.label}</p>
                                        <p className="text-xl font-black text-gray-900">{share.value}</p>
                                    </div>
                                    <div className="w-full h-3 bg-gray-50 rounded-full overflow-hidden">
                                        <div
                                            style={{
                                                backgroundColor: share.color,
                                                width: idx === 2 ? '85%' : idx === 0 ? '12%' : '3%'
                                            }}
                                            className="h-full rounded-full transition-all duration-1000 delay-300"
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-[#25A986] p-10 rounded-[3rem] text-white flex justify-between items-center shadow-2xl shadow-[#25A986]/30">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-1">Available for Settlement</p>
                            <h2 className="text-4xl font-black">₦ 412.5M</h2>
                        </div>
                        <button className="p-4 bg-white/20 hover:bg-white/30 rounded-2xl transition-all active:scale-95">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Recent Payouts */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Automated Payout Logs</h3>
                <div className="space-y-4">
                    {[
                        { hsp: 'Crystal Specialist', amount: '₦ 12,450,000', date: '30m ago', ref: 'SET-9821' },
                        { hsp: 'General Hospital Gbagada', amount: '₦ 4,800,000', date: '1h ago', ref: 'SET-9820' },
                        { hsp: 'Lekki Medical Center', amount: '₦ 25,200,000', date: '4h ago', ref: 'SET-9819' },
                    ].map((set, i) => (
                        <div key={i} className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors cursor-pointer border border-transparent hover:border-gray-200">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                                    <svg width="20" height="20" className="text-[#25A986]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">Settled to {set.hsp}</p>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{set.ref}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-black text-gray-900 text-sm">{set.amount}</p>
                                <p className="text-xs text-gray-400 font-bold">{set.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </SuperAdminLayout>
    );
};

export default SuperAdminRevenue;
