import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import authService from '../services/authService';
import logo from '../assets/logo.png';

const ConfirmEmail = () => {
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState('verifying'); // verifying, success, error
    const [message, setMessage] = useState('');

    useEffect(() => {
        const confirm = async () => {
            const token = searchParams.get('token');
            const email = searchParams.get('email');

            if (!token || !email) {
                setStatus('error');
                setMessage('Invalid confirmation link. Missing token or email.');
                return;
            }

            try {
                await authService.confirmEmail({ token, email });
                setStatus('success');
                setMessage('Your email has been successfully confirmed! You can now log in to your account.');
            } catch (err) {
                setStatus('error');
                setMessage(err.response?.data?.message || 'Email confirmation failed. The link may have expired or is invalid.');
            }
        };

        confirm();
    }, [searchParams]);

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 p-10 text-center border border-gray-100">
                <Link to="/" className="inline-block mb-8">
                    <img src={logo} alt="TBHealth Pay" className="h-12 w-auto animate-pulse" />
                </Link>

                {status === 'verifying' && (
                    <div className="space-y-6">
                        <div className="flex justify-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#25A986]"></div>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Verifying Email...</h2>
                        <p className="text-gray-500">Please wait while we confirm your email address.</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                        <div className="flex justify-center">
                            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500">
                                <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Email Confirmed!</h2>
                        <p className="text-gray-600 leading-relaxed">{message}</p>
                        <Link
                            to="/login"
                            className="block w-full py-4 bg-[#25A986] text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-[#25A986]/20 hover:scale-[1.02] transition-transform"
                        >
                            Go to Login
                        </Link>
                    </div>
                )}

                {status === 'error' && (
                    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                        <div className="flex justify-center">
                            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                                <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Verification Failed</h2>
                        <p className="text-red-500 leading-relaxed font-medium">{message}</p>
                        <div className="flex flex-col gap-3">
                            <Link
                                to="/register"
                                className="block w-full py-4 bg-[#1E293B] text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl"
                            >
                                Back to Registration
                            </Link>
                            <Link to="/contact" className="text-[#25A986] text-sm font-bold hover:underline">Contact Support</Link>
                        </div>
                    </div>
                )}
            </div>

            <p className="mt-8 text-gray-400 text-xs font-bold uppercase tracking-widest">
                &copy; 2026 TBHealth Pay. Secure Healthcare Infrastructure.
            </p>
        </div>
    );
};

export default ConfirmEmail;
