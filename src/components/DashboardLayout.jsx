import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const DashboardLayout = ({ children }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            {/* Mobile Header for styling/menu toggle could go here */}

            {/* Sidebar - Hidden on mobile by default, handled by existing Sidebar styles or parent class */}
            <div className="hidden md:block">
                <Sidebar />
            </div>

            {/* Main Content Wrapper */}
            <div className="md:ml-64 min-h-screen flex flex-col transition-all duration-300">
                <TopBar />
                <main className="p-8 md:p-10 flex-grow">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
