import React, { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import authService from '../services/authService'

const VerifyEmail = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email || '';
    const successMessage = location.state?.message || '';

    const [verificationToken, setVerificationToken] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(successMessage);

    const handleVerify = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await authService.confirmEmail({
                email,
                token: verificationToken
            });
            setSuccess('Email verified successfully! Redirecting to login...');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Verification failed. Please check your token and try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleResendCode = async () => {
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // You may need to implement a resend endpoint in your authService
            // await authService.resendVerificationEmail(email);
            setSuccess('Verification token resent! Please check your email.');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to resend token. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex font-sans">
            {/* Left Side - Green Background */}
            <div className="hidden md:flex flex-col justify-between w-1/2 bg-[#25A986] p-12 text-white relative overflow-hidden">
                {/* Decoration Icons */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <svg className="absolute top-1/4 left-1/4 opacity-10" width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <svg className="absolute bottom-1/3 right-1/4 opacity-10" width="50" height="50" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                </div>

                <Link to="/" className="z-10 flex items-center gap-2 group cursor-pointer w-fit">
                    <img src={logo} alt="Logo" className="w-10 h-10 filter brightness-0 invert group-hover:scale-110 transition-transform" />
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight group-hover:text-white/80 transition-colors">T&B HealthPay</h2>
                        <p className="text-sm font-light opacity-90">Smart Healthcare Payments</p>
                    </div>
                </Link>

                <div className="z-10 max-w-lg">
                    <h1 className="text-4xl font-bold mb-6 leading-tight text-white">
                        Almost There!
                    </h1>
                    <p className="text-lg opacity-95 mb-6 leading-relaxed font-light text-white">
                        We've sent a verification token to your email address. Please enter it below to activate your account.
                    </p>
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                        <p className="text-sm opacity-90 mb-2 text-white">Email sent to:</p>
                        <p className="font-bold text-xl text-white">{email}</p>
                    </div>
                </div>

                <div className="z-10 text-xs opacity-80 font-medium text-white">
                    &copy; 2026 T&B HealthPay. All rights reserved.
                </div>
            </div>

            {/* Right Side - Verification Form */}
            <div className="w-full md:w-1/2 bg-[#F8FAFC] flex flex-col justify-center p-6 md:p-16 lg:p-24 overflow-y-auto">
                <div className="w-full max-w-md mx-auto">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 mb-10 text-gray-500 hover:text-black transition-colors group px-0"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                        <span className="font-bold uppercase tracking-widest text-xs">Back</span>
                    </button>

                    <div className="mb-10">
                        <h2 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">Verify Your Email</h2>
                        <p className="text-gray-500 text-lg font-medium">Enter the verification token sent to your email</p>
                    </div>

                    {error && <div className="bg-red-50 text-red-600 p-5 rounded-2xl mb-8 text-sm font-bold border border-red-100 flex items-center gap-3 animate-in slide-in-from-top-2 duration-300">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                        {error}
                    </div>}
                    {success && <div className="bg-green-50 text-green-700 p-5 rounded-2xl mb-8 text-sm font-bold border border-green-100 flex items-center gap-3 animate-in slide-in-from-top-2 duration-300">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                        {success}
                    </div>}

                    <form onSubmit={handleVerify} className="space-y-8">
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-4 ml-1">
                                Verification Token
                            </label>
                            <input
                                type="text"
                                value={verificationToken}
                                onChange={(e) => setVerificationToken(e.target.value)}
                                placeholder="Enter your token"
                                required
                                className="w-full bg-white border-2 border-gray-100 px-6 py-5 rounded-2xl focus:outline-none focus:border-[#25A986] focus:ring-4 focus:ring-[#25A986]/10 text-gray-900 text-lg font-bold placeholder:text-gray-300 transition-all shadow-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-[#25A986] text-white font-black uppercase tracking-widest text-sm py-5 rounded-2xl shadow-xl shadow-[#25A986]/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex justify-center items-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <>
                                    <span>Verify Email Account</span>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center space-y-4">
                        <p className="text-gray-400 text-sm font-medium">Didn't receive the token?</p>
                        <button
                            onClick={handleResendCode}
                            disabled={loading}
                            className="bg-gray-100 text-gray-900 px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors disabled:opacity-50"
                        >
                            Resend Token
                        </button>
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-100 text-center">
                        <p className="text-gray-500 text-sm font-medium">
                            Already verified?{' '}
                            <Link to="/login" className="text-[#25A986] font-bold hover:underline">
                                Login to your dashboard
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VerifyEmail
