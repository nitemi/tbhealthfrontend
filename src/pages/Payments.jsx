import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import paymentService from '../services/paymentService';

const Payments = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openActionId, setOpenActionId] = useState(null);

    const fetchTransactions = async () => {
        setLoading(true);
        try {
            const data = await paymentService.getPayments();
            if (data && data.length > 0) {
                setTransactions(data);
            } else {
                // Fallback mock data
                setTransactions([
                    { id: 'TXN-001', date: '21 Jan 2026, 10:45 AM', patient: 'Emeka Okonkwo', amount: 15000, method: 'Card (Verve)', status: 'Successful', ref: 'REF123456789' },
                    { id: 'TXN-002', date: '21 Jan 2026, 09:30 AM', patient: 'Anonymous', amount: 5000, method: 'Cash', status: 'Successful', ref: 'REF987654321' },
                    { id: 'TXN-003', date: '20 Jan 2026, 04:15 PM', patient: 'David Johnson', amount: 2500, method: 'Transfer', status: 'Failed', ref: 'REF456123789' },
                ]);
            }
        } catch (err) {
            console.error('Error fetching transactions:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const downloadCSV = () => {
        if (!transactions || transactions.length === 0) return;

        const headers = ["Transaction Ref", "Date", "Payer", "Amount", "Method", "Status"];
        const csvContent = [
            headers.join(','),
            ...transactions.map(txn => {
                const row = [
                    txn.ref || txn.id,
                    txn.date || 'Today',
                    txn.patientName || txn.patient,
                    txn.amount,
                    txn.method || 'Transfer',
                    txn.status
                ];
                return row.join(',');
            })
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('button'); // Using button as anchor isn't strictly necessary but DOM element creation is key
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'transactions.csv';
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <DashboardLayout>
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Payments</h1>
                    <p className="text-gray-500 text-sm mt-1">Real-time transaction history.</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={downloadCSV} className="px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white hover:bg-gray-50 text-gray-600">Download CSV</button>
                    <button onClick={fetchTransactions} className="px-4 py-2 bg-brandGreen text-white rounded-lg text-sm hover:bg-opacity-90">Refresh</button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex gap-4 overflow-x-auto">
                    <button className="px-4 py-2 text-sm font-bold text-brandGreen bg-green-50 rounded-lg whitespace-nowrap">All Transactions</button>
                    <button className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-lg whitespace-nowrap">Successful</button>
                    <button className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-lg whitespace-nowrap">Failed</button>
                    <button className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-lg whitespace-nowrap">Refunds</button>
                </div>

                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brandGreen"></div>
                        </div>
                    ) : (
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Transaction Ref</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date & Time</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Payer</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Method</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {transactions.map((txn) => (
                                    <tr key={txn.id} className="hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-gray-400">{txn.ref || txn.id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">{txn.date || 'Today'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{txn.patientName || txn.patient}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-extrabold text-gray-900">₦{txn.amount.toLocaleString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                                            {txn.method || 'Transfer'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${txn.status === 'Successful' || txn.status === 'Paid' ? 'bg-green-500' :
                                                    txn.status === 'Failed' ? 'bg-red-500' :
                                                        'bg-yellow-500'
                                                    }`}></span>
                                                <span className={`text-xs font-bold uppercase tracking-wider ${txn.status === 'Successful' || txn.status === 'Paid' ? 'text-green-700' :
                                                    txn.status === 'Failed' ? 'text-red-700' :
                                                        'text-yellow-700'
                                                    }`}>{txn.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right relative">
                                            <button
                                                onClick={() => setOpenActionId(openActionId === txn.id ? null : txn.id)}
                                                className="text-gray-400 font-bold hover:text-brandGreen text-xs p-1">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="12" cy="12" r="1"></circle>
                                                    <circle cx="19" cy="12" r="1"></circle>
                                                    <circle cx="5" cy="12" r="1"></circle>
                                                </svg>
                                            </button>
                                            {openActionId === txn.id && (
                                                <>
                                                    <div className="fixed inset-0 z-10" onClick={() => setOpenActionId(null)}></div>
                                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 z-20 overflow-hidden text-left">
                                                        <button
                                                            onClick={() => alert(`Viewing details for ${txn.ref || txn.id}`)}
                                                            className="w-full px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                                            View Details
                                                        </button>
                                                        <button
                                                            onClick={() => window.print()}
                                                            className="w-full px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                                            Download Receipt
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
        </DashboardLayout>
    );
};

export default Payments;

