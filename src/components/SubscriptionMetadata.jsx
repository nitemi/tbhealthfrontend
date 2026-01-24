import React from 'react';

const SubscriptionMetadata = ({ subscriptionId, contractCode, frequency, nextPaymentDate, status }) => {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Subscription Details</h4>
                    <p className="text-xs text-gray-500 font-medium">Recurring payment plan</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Subscription ID</p>
                    <p className="text-sm font-bold text-gray-900 font-mono">{subscriptionId}</p>
                </div>

                {contractCode && (
                    <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Contract Code</p>
                        <p className="text-sm font-bold text-gray-900 font-mono">{contractCode}</p>
                    </div>
                )}

                <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Frequency</p>
                    <p className="text-sm font-bold text-gray-900">{frequency}</p>
                </div>

                {nextPaymentDate && (
                    <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Next Payment</p>
                        <p className="text-sm font-bold text-gray-900">{new Date(nextPaymentDate).toLocaleDateString()}</p>
                    </div>
                )}

                {status && (
                    <div className="p-4 bg-gray-50 rounded-xl col-span-2">
                        <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-2">Status</p>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${status === 'Active' ? 'bg-green-100 text-green-700' :
                                status === 'Paused' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-red-100 text-red-700'
                            }`}>
                            {status}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SubscriptionMetadata;
