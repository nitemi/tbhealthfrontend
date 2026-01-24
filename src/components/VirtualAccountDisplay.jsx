import React from 'react';

const VirtualAccountDisplay = ({ virtualAccountNumber, bankName, ussdCode, amount }) => {
    const copyToClipboard = (text, label) => {
        navigator.clipboard.writeText(text);
        alert(`${label} copied to clipboard!`);
    };

    return (
        <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-8 rounded-[2rem] text-white shadow-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#25A986]/20 rounded-2xl flex items-center justify-center">
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                </div>
                <div>
                    <h3 className="text-xl font-bold">Virtual Account Details</h3>
                    <p className="text-gray-400 text-xs font-medium">Transfer to this account to complete payment</p>
                </div>
            </div>

            <div className="space-y-4">
                {/* Account Number */}
                <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-2">Account Number</p>
                    <div className="flex items-center justify-between">
                        <p className="text-2xl font-black tracking-wider">{virtualAccountNumber}</p>
                        <button
                            onClick={() => copyToClipboard(virtualAccountNumber, 'Account Number')}
                            className="p-2 bg-[#25A986]/20 hover:bg-[#25A986]/30 rounded-xl transition-colors"
                        >
                            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Bank Name */}
                <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-2">Bank Name</p>
                    <p className="text-lg font-bold">{bankName}</p>
                </div>

                {/* Amount */}
                {amount && (
                    <div className="bg-[#25A986]/10 p-5 rounded-2xl border border-[#25A986]/20">
                        <p className="text-[10px] text-[#25A986] uppercase font-black tracking-widest mb-2">Amount to Pay</p>
                        <p className="text-3xl font-black text-[#25A986]">₦{amount.toLocaleString()}</p>
                    </div>
                )}

                {/* USSD Code */}
                {ussdCode && (
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                        <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-2">Quick USSD Code</p>
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-mono font-bold">{ussdCode}</p>
                            <button
                                onClick={() => copyToClipboard(ussdCode, 'USSD Code')}
                                className="p-2 bg-[#25A986]/20 hover:bg-[#25A986]/30 rounded-xl transition-colors"
                            >
                                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-start gap-3">
                <svg width="20" height="20" className="text-yellow-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
                <p className="text-xs text-yellow-200 leading-relaxed">
                    This account is valid for 24 hours. Payment will be automatically confirmed once received.
                </p>
            </div>
        </div>
    );
};

export default VirtualAccountDisplay;
