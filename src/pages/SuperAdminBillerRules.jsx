import React, { useState } from 'react';
import SuperAdminLayout from '../components/SuperAdminLayout';

const SuperAdminBillerRules = () => {
    const rules = [
        { id: 1, name: 'Standard Transaction Fee', type: 'Flat + Percentage', value: '1.5% + ₦100', status: 'Active' },
        { id: 2, name: 'Settlement Escrow Duration', type: 'Time Period', value: '24 Hours', status: 'Active' },
        { id: 3, name: 'Min. Installment Amount', type: 'Threshold', value: '₦ 50,000', status: 'Active' },
        { id: 4, name: 'VAT (Tax) Rate', type: 'Percentage', value: '7.5%', status: 'Active' },
        { id: 5, name: 'Max Installment Term', type: 'Duration', value: '6 Months', status: 'Review Required' },
    ];

    return (
        <SuperAdminLayout>
            <div className="mb-10 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Global Biller Rules</h1>
                    <p className="text-gray-500 font-medium">Define and enforce platform-wide financial parameters</p>
                </div>
                <button className="px-6 py-3 bg-[#25A986] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-[#25A986]/20 transition-all hover:scale-105 active:scale-95">
                    Create New Rule
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Rules List */}
                <div className="lg:col-span-2 space-y-4">
                    {rules.map((rule) => (
                        <div key={rule.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 flex items-center justify-between group hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center gap-5">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg transition-transform group-hover:rotate-6 ${rule.status === 'Active' ? 'bg-green-50 text-[#25A986]' : 'bg-orange-50 text-orange-500'
                                    }`}>
                                    {rule.name[0]}
                                </div>
                                <div>
                                    <h3 className="font-black text-gray-900 leading-tight">{rule.name}</h3>
                                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">{rule.type}</p>
                                </div>
                            </div>
                            <div className="text-right flex items-center gap-8">
                                <div>
                                    <p className="text-lg font-black text-gray-900">{rule.value}</p>
                                    <span className={`text-[9px] font-black uppercase tracking-widest ${rule.status === 'Active' ? 'text-green-600' : 'text-orange-500'
                                        }`}>{rule.status}</span>
                                </div>
                                <button className="p-2.5 text-gray-300 hover:text-[#25A986] transition-colors rounded-xl border border-transparent hover:border-gray-100">
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Info & Global Controls */}
                <div className="space-y-6">
                    <div className="bg-[#1E293B] p-8 rounded-[2.5rem] text-white shadow-2xl">
                        <div className="w-12 h-12 bg-[#25A986]/20 text-[#25A986] rounded-2xl flex items-center justify-center mb-6">
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Security & Compliance</h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-8">All rule changes undergo a mandatory audit trail and are applied globally in real-time. Exercise caution when updating financial parameters.</p>

                        <div className="flex flex-col gap-4">
                            <button className="w-full py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white bg-[#25A986] rounded-2xl shadow-lg shadow-[#25A986]/20 transition-transform active:scale-95">Lock All Rule Changes</button>
                            <button className="w-full py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-white border border-white/10 rounded-2xl transition-all">Download Audit Trail</button>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                        <h4 className="font-bold text-gray-900 mb-4">Rule Conflict Monitor</h4>
                        <div className="flex gap-3 items-center text-xs text-green-600 font-bold bg-green-50 p-4 rounded-2xl">
                            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                            All rules currently stable
                        </div>
                    </div>
                </div>
            </div>
        </SuperAdminLayout>
    );
};

export default SuperAdminBillerRules;
