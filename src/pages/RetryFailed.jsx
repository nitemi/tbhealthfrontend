import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const RetryFailed = () => {
    const [failedTransactions, setFailedTransactions] = useState([
        { id: 'TXN-003', date: '18 Jan 2026, 04:15 PM', patient: 'David Johnson', amount: 2500, method: 'Transfer', reason: 'Insufficient Funds' },
        { id: 'TXN-006', date: '15 Jan 2026, 09:10 AM', patient: 'Sarah Musa', amount: 15000, method: 'Card', reason: 'Issuer Declined' },
        { id: 'TXN-008', date: '12 Jan 2026, 01:25 PM', patient: 'Anonymous', amount: 8500, method: 'USSD', reason: 'Network Timeout' },
    ]);

    const handleRetry = (id) => {
        alert(`Retrying transaction ${id}...`);
        // Add logic to retry transaction
    };

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Failed Transactions</h1>
                <p className="text-gray-500 text-sm mt-1">Review and retry failed payments.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-red-50 border-b border-red-100">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-red-700 uppercase tracking-wider">Transaction Ref</th>
                                <th className="px-6 py-4 text-xs font-semibold text-red-700 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-red-700 uppercase tracking-wider">Patient</th>
                                <th className="px-6 py-4 text-xs font-semibold text-red-700 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-4 text-xs font-semibold text-red-700 uppercase tracking-wider">Reason</th>
                                <th className="px-6 py-4 text-xs font-semibold text-red-700 uppercase tracking-wider text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {failedTransactions.map((txn) => (
                                <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">{txn.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{txn.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{txn.patient}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">₦{txn.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600">
                                            {txn.reason}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <button
                                            onClick={() => handleRetry(txn.id)}
                                            className="px-3 py-1.5 border border-red-200 text-red-600 rounded-lg text-xs font-medium hover:bg-red-50 transition-colors"
                                        >
                                            Retry
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {failedTransactions.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        No failed transactions found. Good job!
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default RetryFailed;
