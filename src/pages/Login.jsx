import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import logo from '../assets/logo.png'
import authService from '../services/authService'

const Login = () => {
    // State to manage which tab is active: 'hospital' or 'patient'
    const [userType, setUserType] = useState('hospital')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const data = await authService.login({ email, password });
            console.log('Login successful:', data)
            navigate('/dashboard')
        } catch (err) {
            console.error('Login error:', err)
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex font-sans">
            {/* Left Side - Green Background (Identical to HospitalRegistration) */}
            <div className="hidden md:flex flex-col justify-between w-1/2 bg-[#25A986] p-12 text-white relative overflow-hidden">
                {/* Decoration Icons */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <svg className="absolute top-3/4 left-1/4 opacity-10" width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
                    <svg className="absolute bottom-32 left-1/2 opacity-10" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                    <svg className="absolute bottom-24 left-2/3 opacity-10" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                    <svg className="absolute bottom-40 right-10 opacity-10" width="35" height="35" viewBox="0 0 24 24" fill="currentColor"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                </div>

                {/* Brand Logo Area */}
                <Link to="/" className="z-10 flex items-center gap-2 group cursor-pointer w-fit">
                    <img src={logo} alt="Logo" className="w-10 h-10 filter brightness-0 invert group-hover:scale-110 transition-transform" />
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight group-hover:text-white/80 transition-colors text-white">T&B HealthPay</h2>
                        <p className="text-sm font-light opacity-90 text-white">Smart Healthcare Payments</p>
                    </div>
                </Link>

                {/* Main Content Area */}
                <div className="z-10 max-w-lg">
                    <h1 className="text-4xl font-bold mb-6 leading-tight">
                        Welcome Back!
                    </h1>
                    <p className="text-lg opacity-90 mb-10 leading-relaxed font-light">
                        Sign In to access your dashboard and manage your healthcare payments seamlessly.
                    </p>

                    {/* Stats Boxes */}
                    <div className="flex gap-4">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 flex-1 border border-white/10">
                            <h3 className="text-3xl font-bold mb-1">2B+</h3>
                            <p className="text-sm opacity-80">Transactions Processed</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 flex-1 border border-white/10">
                            <h3 className="text-3xl font-bold mb-1">500+</h3>
                            <p className="text-sm opacity-80">Partner Hospitals</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="z-10 text-xs opacity-70">
                    &copy; 2026 T&B HealthPay. All rights reserved.
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full md:w-1/2 bg-[#F8FAFC] flex flex-col justify-center p-6 md:p-16 lg:p-24 overflow-y-auto">
                <div className="w-full max-w-md mx-auto">

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-black mb-2">Sign In</h2>
                        <p className="text-gray-500 text-lg">Enter your credentials to access your account.</p>
                    </div>

                    {/* Tab Switcher */}
                    <div className="flex gap-4 mb-8">
                        <button
                            onClick={() => setUserType('hospital')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg border font-medium transition-all ${userType === 'hospital'
                                ? 'bg-[#EAFBF6] border-[#25A986] text-[#25A986]'
                                : 'bg-transparent border-gray-200 text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={userType === 'hospital' ? 'text-[#25A986]' : 'text-gray-500'}>
                                <path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v9" />
                                <path d="M10 9h4" />
                            </svg>
                            Hospital
                        </button>
                        <button
                            onClick={() => setUserType('patient')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg border font-medium transition-all ${userType === 'patient'
                                ? 'bg-[#EAFBF6] border-[#25A986] text-[#25A986]'
                                : 'bg-transparent border-gray-200 text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={userType === 'patient' ? 'text-[#25A986]' : 'text-gray-500'}>
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                            Patient
                        </button>
                    </div>

                    {error && (
                        <div className="mb-4 p-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        <InputField
                            label="Email Address"
                            type="email"
                            placeholder="you@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            icon={
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            }
                        />

                        <div className="flex justify-between items-center mb-1.5">
                            <label className="text-black font-semibold text-sm">Password</label>
                            <Link to="/forgot-password" className="text-sm text-[#25A986] hover:underline font-medium">
                                Forgot Password?
                            </Link>
                        </div>
                        <div className="relative mb-6">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </div>
                            <input
                                type="password"
                                placeholder="**********"
                                className="w-full bg-white border border-gray-200 rounded-lg py-3 pl-10 pr-3 focus:outline-none focus:border-[#25A986] focus:ring-1 focus:ring-[#25A986] text-sm placeholder-gray-400"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-[#25A986] text-white font-black uppercase tracking-[0.2em] text-sm py-5 rounded-2xl mt-4 shadow-xl shadow-[#25A986]/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex justify-center items-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <>
                                    <span>Sign In to Dashboard</span>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13.8 12H3" /></svg>
                                </>
                            )}
                        </button>

                        <div className="mt-8 text-center">
                            <p className="text-gray-600">
                                Don't have an account? <Link to="/register" className="text-[#25A986] font-medium hover:underline">Sign Up</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login
