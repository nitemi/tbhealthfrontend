import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import paymentService from '../services/paymentService';

const Invoices = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('All');
    const [openActionId, setOpenActionId] = useState(null);
    const [invoicesData, setInvoicesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState([
        { label: 'Total', value: '0', amount: '0.00', icon: 'total', color: 'green' },
        { label: 'Paid', value: '0', amount: '0.00', icon: 'paid', color: 'teal' },
        { label: 'Pending', value: '0', amount: '0.00', icon: 'pending', color: 'orange' },
        { label: 'Overdue', value: '0', amount: '0.00', icon: 'overdue', color: 'red' },
    ]);

    useEffect(() => {
        const fetchInvoices = async () => {
            try {
                const data = await paymentService.getPayments();
                // Map API data to our table format if necessary
                // For now, using mock fallback if API returns empty but we want to show the UI
                if (data && data.length > 0) {
                    setInvoicesData(data);
                    // Update stats based on fetched data
                    const total = data.length;
                    const paid = data.filter(i => i.status === 'Paid').length;
                    const pending = data.filter(i => i.status === 'Pending').length;
                    const overdue = data.filter(i => i.status === 'Overdue' || i.status === 'Due').length;

                    const totalAmount = data.reduce((acc, curr) => acc + curr.amount, 0);

                    setStats([
                        { label: 'Total', value: total.toString(), amount: totalAmount.toLocaleString() + '.00', icon: 'total', color: 'green' },
                        { label: 'Paid', value: paid.toString(), amount: data.filter(i => i.status === 'Paid').reduce((a, c) => a + c.amount, 0).toLocaleString() + '.00', icon: 'paid', color: 'teal' },
                        { label: 'Pending', value: pending.toString(), amount: data.filter(i => i.status === 'Pending').reduce((a, c) => a + c.amount, 0).toLocaleString() + '.00', icon: 'pending', color: 'orange' },
                        { label: 'Overdue', value: overdue.toString(), amount: overdue > 0 ? 'Needs Attention' : '0.00', icon: 'overdue', color: 'red' },
                    ]);
                } else {
                    // Fallback mock data for demonstration if API is empty
                    setInvoicesData([
                        { id: 'INV-26-001', description: 'General Consultation', patient: 'Mike Salako', type: 'Single', amount: 450000, dueDate: '21/01/2026', status: 'Paid' },
                        { id: 'INV-26-002', description: 'Dental Surgery - 3 month plan', patient: 'Yemi Best', type: 'Instalment', amount: 250000, dueDate: '22/01/2026', status: 'Due' },
                        { id: 'INV-26-003', description: 'Specialist Consultation', patient: 'Daniel Ayodeji', type: 'Simple', amount: 40000, dueDate: '21/01/2026', status: 'Pending' },
                        { id: 'INV-26-004', description: 'Physiotherapy', patient: 'Tolu Dan', type: 'Subscription', amount: 30000, dueDate: '21/01/2026', status: 'Overdue' },
                    ]);
                    setStats([
                        { label: 'Total', value: '8', amount: '12,600,000.00', icon: 'total', color: 'green' },
                        { label: 'Paid', value: '5', amount: '12,600,000.00', icon: 'paid', color: 'teal' },
                        { label: 'Pending', value: '2', amount: '12,600,000.00', icon: 'pending', color: 'orange' },
                        { label: 'Overdue', value: '1', amount: 'Needs Attention', icon: 'overdue', color: 'red' },
                    ]);
                }
            } catch (error) {
                console.error('Error fetching invoices:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchInvoices();
    }, []);

    const filteredInvoices = activeTab === 'All'
        ? invoicesData
        : invoicesData.filter(inv => inv.status === activeTab);

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Paid': return 'bg-[#E8F5E9] text-[#2E7D32]';
            case 'Due': return 'bg-[#E3F2FD] text-[#1565C0]';
            case 'Pending': return 'bg-[#FFF3E0] text-[#E65100]';
            case 'Overdue': return 'bg-[#FFEBEE] text-[#C62828]';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    const toggleActions = (id) => {
        if (openActionId === id) setOpenActionId(null);
        else setOpenActionId(id);
    };

    return (
        <DashboardLayout>
            <div className="max-w-[1400px] mx-auto animate-in fade-in duration-500">
                {/* Header Section */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-[#1E293B]">Invoices</h1>
                        <p className="text-[#64748B] mt-1 font-medium">Track all payment transactions</p>
                    </div>
                    <button
                        onClick={() => navigate('/dashboard/send-invoice')}
                        className="bg-[#0D9488] hover:bg-[#0F766E] text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-md active:scale-95">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        Create Invoice
                    </button>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm hover:shadow-lg transition-all duration-300">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-2.5 rounded-xl ${stat.color === 'green' ? 'bg-[#F0FDF4]' :
                                    stat.color === 'teal' ? 'bg-[#F0FDFA]' :
                                        stat.color === 'orange' ? 'bg-[#FFF7ED]' : 'bg-[#FEF2F2]'
                                    }`}>
                                    {stat.icon === 'total' && <svg className="text-[#22C55E]" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>}
                                    {stat.icon === 'paid' && <svg className="text-[#0D9488]" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>}
                                    {stat.icon === 'pending' && <svg className="text-[#F59E0B]" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>}
                                    {stat.icon === 'overdue' && <svg className="text-[#EF4444]" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>}
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${stat.color === 'green' ? 'bg-[#F0FDF4] text-[#166534]' :
                                    stat.color === 'teal' ? 'bg-[#F0FDFA] text-[#115E59]' :
                                        stat.color === 'orange' ? 'bg-[#FFF7ED] text-[#9A3412]' : 'bg-[#FEF2F2] text-[#991B1B]'
                                    }`}>
                                    {stat.label}
                                </span>
                            </div>
                            <h2 className="text-3xl font-extrabold text-[#1E293B] mb-1">{stat.value}</h2>
                            <p className="text-[#64748B] text-sm font-semibold">{stat.amount.startsWith('Needs') ? '' : '#'} {stat.amount}</p>
                        </div>
                    ))}
                </div>

                {/* Filters and Table Section */}
                <div className="bg-white rounded-[2rem] border border-[#E2E8F0] shadow-sm overflow-hidden min-h-[400px]">
                    <div className="p-6 border-b border-[#F1F5F9] flex justify-between items-center bg-[#FCFAFE]/30">
                        <div className="flex bg-[#F1F5F9] p-1.5 rounded-2xl w-fit">
                            {['All', 'Pending', 'Paid', 'Overdue'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-7 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === tab
                                        ? 'bg-white text-[#0D9488] shadow-md scale-100'
                                        : 'text-[#64748B] hover:text-[#1E293B] hover:bg-white/50'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <button className="flex items-center gap-2 px-5 py-2.5 border border-[#E2E8F0] rounded-xl text-sm font-bold text-[#475569] hover:bg-[#F8FAFC] transition-colors">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                            </svg>
                            Filters
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        {loading ? (
                            <div className="flex justify-center items-center py-20">
                                <svg className="animate-spin h-8 w-8 text-[#0D9488]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            </div>
                        ) : (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-[#94A3B8] text-[11px] font-bold uppercase tracking-[0.1em] border-b border-[#F1F5F9]">
                                        <th className="px-8 py-6">Invoice</th>
                                        <th className="px-8 py-6">Patient</th>
                                        <th className="px-8 py-6">Type</th>
                                        <th className="px-8 py-6">Amount</th>
                                        <th className="px-8 py-6">Due Date</th>
                                        <th className="px-8 py-6">Status</th>
                                        <th className="px-8 py-6 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F1F5F9]">
                                    {filteredInvoices.map((inv) => (
                                        <tr key={inv.id} className="hover:bg-[#F8FAFC]/80 transition-all duration-200 group">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] flex items-center justify-center text-[#0D9488] group-hover:scale-110 transition-transform">
                                                        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-[#1E293B] group-hover:text-[#0D9488] transition-colors">{inv.id}</p>
                                                        <p className="text-xs text-[#94A3B8] mt-0.5 font-medium">{inv.description}</p>

                                                        {/* PaywithAccount Metadata */}
                                                        {inv.virtual_account_number && (
                                                            <div className="mt-2 flex items-center gap-2">
                                                                <span className="text-[9px] font-black uppercase bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">VA: {inv.virtual_account_number}</span>
                                                                <span className="text-[9px] font-black uppercase bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">{inv.bank_name}</span>
                                                            </div>
                                                        )}
                                                        {inv.subscription_id && (
                                                            <div className="mt-2 flex items-center gap-2">
                                                                <span className="text-[9px] font-black uppercase bg-blue-50 px-1.5 py-0.5 rounded text-blue-500">Sub: {inv.subscription_id}</span>
                                                                {inv.contract_code && <span className="text-[9px] font-black uppercase bg-blue-50 px-1.5 py-0.5 rounded text-blue-500">Code: {inv.contract_code}</span>}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <p className="text-[15px] font-bold text-[#1E293B]">{inv.patient}</p>
                                            </td>
                                            <td className="px-8 py-6">
                                                <p className="text-sm font-semibold text-[#64748B]">{inv.type}</p>
                                            </td>
                                            <td className="px-8 py-6 font-bold text-[#1E293B] text-[15px]">
                                                #{inv.amount.toLocaleString()}
                                            </td>
                                            <td className="px-8 py-6 text-sm font-medium text-[#64748B]">
                                                {inv.dueDate}
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${getStatusStyles(inv.status)}`}>
                                                    {inv.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-center relative">
                                                <button
                                                    onClick={() => toggleActions(inv.id)}
                                                    className={`p-2 rounded-xl transition-all duration-200 ${openActionId === inv.id ? 'bg-[#0D9488] text-white' : 'text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#1E293B]'}`}
                                                >
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                        <circle cx="12" cy="12" r="1"></circle>
                                                        <circle cx="19" cy="12" r="1"></circle>
                                                        <circle cx="5" cy="12" r="1"></circle>
                                                    </svg>
                                                </button>

                                                {/* Action Dropdown */}
                                                {openActionId === inv.id && (
                                                    <>
                                                        <div
                                                            className="fixed inset-0 z-10"
                                                            onClick={() => setOpenActionId(null)}
                                                        ></div>
                                                        <div className="absolute right-8 mt-2 w-56 bg-white rounded-[1.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.12)] border border-[#E2E8F0] z-20 py-3 animate-in fade-in zoom-in duration-200 origin-top-right">
                                                            <div className="px-4 py-2 mb-1 border-b border-[#F1F5F9]">
                                                                <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">Available Actions</p>
                                                            </div>
                                                            <button
                                                                onClick={() => navigate('/dashboard/reports')}
                                                                className="w-full text-left px-4 py-2.5 text-sm font-bold text-[#475569] hover:bg-[#F8FAFC] flex items-center gap-3 transition-colors">
                                                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                                                View Details
                                                            </button>
                                                            <button
                                                                onClick={() => window.print()}
                                                                className="w-full text-left px-4 py-2.5 text-sm font-bold text-[#475569] hover:bg-[#F8FAFC] flex items-center gap-3 transition-colors">
                                                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                                                Download PDF
                                                            </button>

                                                            {inv.status === 'Paid' ? (
                                                                <>
                                                                    <button
                                                                        onClick={() => {
                                                                            navigator.clipboard.writeText(inv.virtual_account_number);
                                                                            alert('Virtual Account Number copied!');
                                                                        }}
                                                                        className="w-full text-left px-4 py-2.5 text-sm font-bold text-[#0D9488] hover:bg-[#F0FDFA] flex items-center gap-3 transition-colors">
                                                                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                                                        Copy Virtual Account
                                                                    </button>
                                                                    <button
                                                                        onClick={() => window.print()}
                                                                        className="w-full text-left px-4 py-2.5 text-sm font-bold text-[#0D9488] hover:bg-[#F0FDFA] flex items-center gap-3 transition-colors pt-2 border-t border-[#F1F5F9] mt-1">
                                                                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                                                                        Print Receipt
                                                                    </button>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <button
                                                                        onClick={() => {
                                                                            navigator.clipboard.writeText(`https://tbhealthpay.com/pay/${inv.id}`);
                                                                            alert('Payment link copied to clipboard!');
                                                                        }}
                                                                        className="w-full text-left px-4 py-2.5 text-sm font-bold text-[#0D9488] hover:bg-[#F0FDFA] flex items-center gap-3 transition-colors pt-2 border-t border-[#F1F5F9] mt-1">
                                                                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                                                                        Copy Pay Link
                                                                    </button>
                                                                    <button
                                                                        onClick={() => alert(`Reminder sent to ${inv.patient}`)}
                                                                        className="w-full text-left px-4 py-2.5 text-sm font-bold text-[#0D9488] hover:bg-[#F0FDFA] flex items-center gap-3 transition-colors">
                                                                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                                                                        {inv.status === 'Overdue' ? 'Urgent Reminder' : 'Send Reminder'}
                                                                    </button>
                                                                    <button
                                                                        onClick={() => navigate('/dashboard/send-invoice', { state: { invoice: inv } })}
                                                                        className="w-full text-left px-4 py-2.5 text-sm font-bold text-[#475569] hover:bg-[#F8FAFC] flex items-center gap-3 transition-colors">
                                                                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                                                        Edit Invoice
                                                                    </button>
                                                                </>
                                                            )}

                                                            <button
                                                                onClick={() => {
                                                                    if (window.confirm('Are you sure you want to delete this invoice?')) {
                                                                        alert('Invoice deleted');
                                                                        setOpenActionId(null);
                                                                    }
                                                                }}
                                                                className="w-full text-left px-4 py-2.5 text-sm font-bold text-[#EF4444] hover:bg-[#FEF2F2] flex items-center gap-3 border-t border-[#F1F5F9] mt-1 pt-2 transition-colors">
                                                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                                                Delete Invoice
                                                            </button>
                                                        </div>
                                                    </>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Invoices;
