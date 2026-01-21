import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import patientIcon from '../assets/icons/patient_white.svg';

const PatientRegistration = () => {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4 relative">
            <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-black transition-colors font-bold text-sm bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Back to Home
            </Link>

            <div className="text-center mb-12 flex flex-col items-center">
                <Link to="/">
                    <img src={logo} alt="TBHealth Pay" className="h-16 w-auto mb-4 hover:scale-110 transition-transform" />
                </Link>
                <div className="bg-brandYellow p-4 rounded-2xl mb-6 shadow-lg shadow-brandYellow/20">
                    <img src={patientIcon} alt="Patient" className="w-8 h-8" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-black pb-2">Patient Onboarding</h1>
                <p className="text-gray-600 max-w-md mx-auto">Patient registration is currently being finalized. You will soon be able to manage your health bills and instalments here.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm max-w-md w-full text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Stay Tuned!</h3>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                    We're building a seamless way for you to pay for healthcare. Registration will be open shortly.
                </p>
                <Link to="/" className="inline-block bg-brandYellow text-white font-bold py-3.5 px-8 rounded-xl shadow-md hover:bg-opacity-90 transition-all">
                    Return to Homepage
                </Link>
            </div>
        </div>
    );
};

export default PatientRegistration;
