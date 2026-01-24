import React, { useState } from 'react';
import SuperAdminLayout from '../components/SuperAdminLayout';

const SuperAdminLogs = () => {
    const logs = [
        { id: 1, user: 'Admin (Blessing)', action: 'Updated Global Fee Rate', target: 'Biller Rules', time: '12 mins ago', level: 'Critical' },
        { id: 2, user: 'System', action: 'Automated Payout Triggered', target: 'Crystal Specialist', time: '45 mins ago', level: 'Info' },
        { id: 3, user: 'Admin (Blessing)', action: 'Verified Hospital Documents', target: 'Federal Medical Center', time: '2 hours ago', level: 'Success' },
        { id: 4, user: 'System', action: 'Failed Debit Attempt', target: 'INV-20210', time: '4 hours ago', level: 'Warning' },
        { id: 5, user: 'Admin (Blessing)', action: 'Suspended Account', target: 'St. Nicholas Hospital', time: '1 day ago', level: 'Danger' },
        { id: 6, user: 'Admin (Blessing)', action: 'New Rule Created', target: 'Installment Min Threshold', time: '1 day ago', level: 'Success' },
    ];

    return (
        <SuperAdminLayout>
            <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">System Audit Logs</h1>
                    <p className="text-gray-500 font-medium font-mono text-sm tracking-tight text-opacity-80">Traceable history of all platform activity and administrative changes.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-6 py-3 bg-[#1E293B] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all hover:scale-105 active:scale-95">Download Full Log History</button>
                    <button className="px-6 py-3 bg-red-50 text-red-600 border border-red-100 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-100 transition-colors">Clear Non-Critical Logs</button>
                </div>
            </div>

            {/* Log Stream */}
            <div className="bg-[#1E293B] rounded-[3rem] p-4 md:p-8 shadow-2xl relative overflow-hidden border border-white/5">
                {/* Decoration */}
                <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                    <svg width="120" height="120" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></svg>
                </div>

                <div className="space-y-4 relative z-10">
                    {logs.map((log) => (
                        <div key={log.id} className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all group flex-wrap md:flex-nowrap">
                            <div className={`w-3 h-12 rounded-full hidden md:block ${log.level === 'Critical' ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]' :
                                    log.level === 'Success' ? 'bg-[#25A986]' :
                                        log.level === 'Warning' ? 'bg-yellow-500' :
                                            log.level === 'Danger' ? 'bg-red-600' : 'bg-blue-400'
                                }`}></div>

                            <div className="flex-grow">
                                <div className="flex items-center gap-3 mb-1 flex-wrap">
                                    <span className="text-xs font-black text-[#25A986] uppercase tracking-widest">{log.user}</span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
                                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${log.level === 'Critical' ? 'bg-red-500/20 text-red-500' :
                                            log.level === 'Success' ? 'bg-green-500/20 text-green-500' :
                                                log.level === 'Warning' ? 'bg-yellow-500/20 text-yellow-500' :
                                                    log.level === 'Danger' ? 'bg-red-600/20 text-red-600' : 'bg-blue-500/20 text-blue-500'
                                        }`}>{log.level}</span>
                                </div>
                                <h3 className="text-white font-bold text-lg leading-tight tracking-tight group-hover:text-[#25A986] transition-colors">{log.action}</h3>
                                <div className="mt-2 flex items-center gap-2 text-gray-400 text-xs font-medium">
                                    <span className="opacity-60 uppercase font-black tracking-widest text-[10px] bg-white/5 px-2 py-1 rounded">Target:</span>
                                    <span className="text-white/80">{log.target}</span>
                                </div>
                            </div>

                            <div className="md:text-right border-t md:border-t-0 border-white/10 pt-4 md:pt-0 w-full md:w-auto">
                                <p className="text-white/90 font-mono text-sm leading-none">{log.time}</p>
                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-2">{new Date().toLocaleDateString()}</p>
                            </div>

                            <button className="p-3 bg-white/5 rounded-2xl text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white">
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14m-7-7l7 7-7 7"></path></svg>
                            </button>
                        </div>
                    ))}
                </div>

                <button className="w-full mt-10 py-5 bg-white/5 border border-dashed border-white/20 rounded-[2rem] text-gray-400 text-xs font-black uppercase tracking-[0.3em] hover:bg-white/10 hover:text-white transition-all">Load Earlier Activity</button>
            </div>
        </SuperAdminLayout>
    );
};

export default SuperAdminLogs;
