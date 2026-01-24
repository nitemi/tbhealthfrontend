import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

const SuperAdminSidebar = () => {
    const location = useLocation();

    const menuItems = [
        { name: 'Overview', path: '/super-admin', icon: <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" /> },
        { name: 'Hospitals', path: '/super-admin/hospitals', icon: <path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v9" /> },
        { name: 'Global Transactions', path: '/super-admin/transactions', icon: <><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></> },
        { name: 'Biller Rules', path: '/super-admin/rules', icon: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></> },
        { name: 'Revenue Share', path: '/super-admin/revenue', icon: <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></> },
        { name: 'System Logs', path: '/super-admin/logs', icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /> },
    ];

    return (
        <div className="w-64 bg-[#1E293B] h-screen fixed flex flex-col justify-between py-6 z-40 text-white">
            <div>
                {/* Logo */}
                <Link to="/" className="px-6 mb-8 flex items-center gap-2 group">
                    <img src={logo} alt="T&B HealthPay" className="w-8 h-8 filter brightness-0 invert group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-lg text-white group-hover:text-[#25A986] transition-colors">Super Admin</span>
                </Link>

                {/* Navigation */}
                <ul className="px-4 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <li key={item.name}>
                                <Link
                                    to={item.path}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? 'bg-[#25A986] text-white shadow-lg shadow-[#25A986]/20'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        {item.icon}
                                    </svg>
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Bottom Links */}
            <div className="px-4 space-y-2">
                <button
                    onClick={() => {
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        window.location.href = '/login';
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Logout Admin
                </button>
            </div>
        </div>
    );
};

export default SuperAdminSidebar;
