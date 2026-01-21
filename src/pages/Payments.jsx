import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import paymentService from '../services/paymentService';

const Payments = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTransactions = async () => {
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

        fetchTransactions();
    }, []);

    return (
        <DashboardLayout>
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Payments</h1>
                    <p className="text-gray-500 text-sm mt-1">Real-time transaction history.</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white hover:bg-gray-50 text-gray-600">Download CSV</button>
                    <button className="px-4 py-2 bg-brandGreen text-white rounded-lg text-sm hover:bg-opacity-90">Refresh</button>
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
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <button className="text-gray-400 font-bold hover:text-brandGreen text-xs">VIEW RECEIPT</button>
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

