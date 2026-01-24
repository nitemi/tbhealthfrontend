import React from 'react';

const InstallmentMetadata = ({ downPayment, totalAmount, numberOfPayments, repeatFrequency, nextPaymentDate, remainingBalance }) => {
    const paidAmount = totalAmount - remainingBalance;
    const progressPercentage = (paidAmount / totalAmount) * 100;

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M4 6h16M4 12h16m-7 6h7"></path>
                        <path d="M4 18h4"></path>
                    </svg>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Installment Plan</h4>
                    <p className="text-xs text-gray-500 font-medium">Payment breakdown</p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-xs font-bold text-gray-500">Payment Progress</p>
                    <p className="text-xs font-black text-[#25A986]">{progressPercentage.toFixed(0)}%</p>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-[#25A986] to-[#0D9488] rounded-full transition-all duration-500"
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Down Payment</p>
                    <p className="text-sm font-bold text-gray-900">₦{downPayment.toLocaleString()}</p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Total Amount</p>
                    <p className="text-sm font-bold text-gray-900">₦{totalAmount.toLocaleString()}</p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Installments</p>
                    <p className="text-sm font-bold text-gray-900">{numberOfPayments} Payments</p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">Frequency</p>
                    <p className="text-sm font-bold text-gray-900">{repeatFrequency}</p>
                </div>

                {nextPaymentDate && (
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                        <p className="text-[9px] text-blue-600 uppercase font-black tracking-widest mb-1">Next Payment</p>
                        <p className="text-sm font-bold text-blue-700">{new Date(nextPaymentDate).toLocaleDateString()}</p>
                    </div>
                )}

                <div className="p-4 bg-[#25A986]/10 rounded-xl border border-[#25A986]/20">
                    <p className="text-[9px] text-[#25A986] uppercase font-black tracking-widest mb-1">Remaining</p>
                    <p className="text-sm font-bold text-[#25A986]">₦{remainingBalance.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};

export default InstallmentMetadata;
