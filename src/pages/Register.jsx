import React from 'react'
import { Link } from 'react-router-dom'
// Using our new white icons
import hospitalIcon from '../assets/icons/hospital_white.svg'
import patientIcon from '../assets/icons/patient_white.svg'
import logo from '../assets/logo.png'

const Register = () => {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4 relative">
            <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-black transition-colors font-bold text-sm bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Back to Home
            </Link>

            <div className="text-center mb-8 flex flex-col items-center">
                <Link to="/">
                    <img src={logo} alt="TBHealth Pay" className="h-16 w-auto mb-4 hover:scale-110 transition-transform" />
                </Link>
                <h1 className="text-3xl md:text-4xl font-bold text-black pb-2">Create Account</h1>
                <p className="text-gray-600">Select your account type to get started</p>
            </div>

            <div className="flex flex-col gap-4 w-full max-w-lg">
                {/* Hospital Card */}
                <Link to="/register/hospital" className="group">
                    <div className="bg-white border hover:border-brandGreen transition-colors border-gray-200 rounded-2xl p-6 flex flex-row items-center cursor-pointer shadow-sm hover:shadow-md">
                        <div className="bg-brandGreen p-3 rounded-lg flex items-center justify-center min-w-[50px] min-h-[50px]">
                            <img src={hospitalIcon} alt="Hospital" className="w-6 h-6" />
                        </div>
                        <div className="ml-4 flex-grow">
                            <div className="flex justify-between items-center">
                                <h3 className="font-semibold text-lg text-black">Hospital/Clinic</h3>
                                <span className="text-gray-400 group-hover:text-brandGreen transition-colors">→</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">
                                Register your healthcare facility to start accepting smart payments
                            </p>
                        </div>
                    </div>
                </Link>

                {/* Patient Card */}
                <Link to="/register/patient" className="group">
                    <div className="bg-white border hover:border-brandYellow transition-colors border-gray-200 rounded-2xl p-6 flex flex-row items-center cursor-pointer shadow-sm hover:shadow-md">
                        <div className="bg-brandYellow p-3 rounded-lg flex items-center justify-center min-w-[50px] min-h-[50px]">
                            <img src={patientIcon} alt="Patient" className="w-6 h-6" />
                        </div>
                        <div className="ml-4 flex-grow">
                            <div className="flex justify-between items-center">
                                <h3 className="font-semibold text-lg text-black">Patient</h3>
                                <span className="text-gray-400 group-hover:text-brandYellow transition-colors">→</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">
                                Sign up to manage your healthcare payments and instalments
                            </p>
                        </div>
                    </div>
                </Link>
            </div>

            <div className="mt-8 text-center">
                <p className="text-gray-600">
                    Already have an account? <Link to="/login" className="text-brandGreen font-medium">Sign in</Link>
                </p>
                <p className="text-sm text-gray-500 mt-8">
                    Need help? Visit our Help Center or contact us on 02018881106
                </p>
            </div>
        </div>
    )
}

export default Register
