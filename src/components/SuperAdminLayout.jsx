import SuperAdminSidebar from './SuperAdminSidebar';
import SuperAdminTopBar from './SuperAdminTopBar';

const SuperAdminLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#F1F5F9]">
            {/* Sidebar */}
            <div className="hidden md:block">
                <SuperAdminSidebar />
            </div>

            {/* Main Content Wrapper */}
            <div className="md:ml-64 min-h-screen flex flex-col transition-all duration-300">
                <SuperAdminTopBar />
                <main className="p-8 md:p-10 flex-grow">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default SuperAdminLayout;
