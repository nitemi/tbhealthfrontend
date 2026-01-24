import React from 'react';
import { Link } from 'react-router-dom';

const SuperAdminTopBar = () => {
    return (
        <header className="flex flex-col md:flex-row justify-between items-center py-4 px-8 bg-white border-b border-gray-100">
            {/* Search */}
            <div className="relative w-full md:w-1/2">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                </span>
                <input
                    type="text"
                    placeholder="Search hospitals, transactions, logs..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border-none bg-gray-50 focus:outline-none focus:ring-1 focus:ring-[#25A986] placeholder-gray-400 text-sm"
                />
            </div>

            {/* Right Section: Notification & Profile */}
            <div className="flex items-center gap-6 mt-4 md:mt-0">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg border border-red-100">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-black uppercase tracking-widest">Live Platform Mode</span>
                </div>

                <button className="relative text-gray-500 hover:text-gray-700">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="flex items-center gap-3">
                    <div className="text-right hidden lg:block">
                        <p className="text-sm font-bold text-gray-900 leading-none">Platform Owner</p>
                        <p className="text-[10px] text-[#25A986] font-black uppercase tracking-widest mt-1">Super Admin</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#1E293B] flex items-center justify-center text-white font-black border border-gray-200 cursor-pointer text-sm shadow-sm group-hover:scale-110 transition-transform">
                        TB
                    </div>
                </div>
            </div>
        </header>
    );
};

export default SuperAdminTopBar;
