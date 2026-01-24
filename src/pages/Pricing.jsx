import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Pricing = () => {
    return (
        <div className="bg-white min-h-screen font-sans text-slate-900">
            <Navbar />

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-50 via-white to-white overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brandGreen/10 rounded-full blur-3xl opacity-50"></div>
                <div className="container mx-auto px-6 text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                        Transparent, Simple <span className="text-brandGreen">Pricing</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        No hidden charges. We only grow when you grow. Our fee structure is designed to be fair and predictable.
                    </p>
                </div>
            </div>

            {/* Pricing Cards */}
            <div className="container mx-auto px-6 pb-24">
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Processing Fee Card */}
                    <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 relative group hover:-translate-y-1 transition-transform duration-300">
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                            <svg className="w-24 h-24 text-brandGreen" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.15-1.46-3.27-3.4h1.96c.1 1.05 1.18 1.91 2.53 1.91 1.29 0 2.13-.81 2.13-1.88 0-1.09-.86-1.63-2.43-2.09-2.01-.59-2.97-1.51-2.97-3.07 0-1.68 1.34-2.82 2.97-3.14V4h2.75v1.93c1.6.36 2.87 1.46 3.01 3.25h-1.96c-.1-1.07-1.12-1.75-2.38-1.75-1.25 0-1.96.86-1.96 1.7 0 1.02.81 1.5 2.51 2.08 2.01.68 3.01 1.63 3.01 3.2 0 1.76-1.45 2.92-3.2 3.29z" /></svg>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">Processing Fee</h3>
                        <div className="flex items-baseline mb-4">
                            <span className="text-4xl font-extrabold text-brandGreen">1.35%</span>
                            <span className="ml-2 text-slate-500 font-medium">per transaction</span>
                        </div>
                        <ul className="space-y-4 mb-6">
                            <li className="flex items-start">
                                <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span className="text-slate-600">Capped at <strong className="text-slate-900">₦2,000</strong></span>
                            </li>
                            <li className="flex items-start">
                                <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span className="text-slate-600">Secure payment gateway</span>
                            </li>
                        </ul>
                        <p className="text-sm text-slate-400 mt-auto pt-4 border-t border-slate-50">Charged by payment processor</p>
                    </div>

                    {/* Platform Fee Card */}
                    <div className="bg-slate-900 rounded-2xl p-8 shadow-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-brandGreen/20 rounded-full blur-3xl"></div>
                        <h3 className="text-2xl font-bold text-white mb-2">Platform Fee</h3>
                        <div className="flex items-baseline mb-4">
                            <span className="text-4xl font-extrabold text-brandGreen">2–5%</span>
                            <span className="ml-2 text-slate-400 font-medium">post-settlement</span>
                        </div>
                        <ul className="space-y-4 mb-6">
                            <li className="flex items-start">
                                <svg className="w-5 h-5 text-brandGreen mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span className="text-slate-300">Capped at <strong className="text-white">₦100,000</strong></span>
                            </li>
                            <li className="flex items-start">
                                <svg className="w-5 h-5 text-brandGreen mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span className="text-slate-300">Includes escrow service</span>
                            </li>
                            <li className="flex items-start">
                                <svg className="w-5 h-5 text-brandGreen mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span className="text-slate-300">Advanced dashboard & reporting</span>
                            </li>
                        </ul>
                        <p className="text-sm text-slate-500 mt-auto pt-4 border-t border-slate-800">Deducted from settlement</p>
                    </div>
                </div>
            </div>

            {/* Payment Flow */}
            <div className="bg-slate-50 py-20">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">How Funds Move</h2>
                        <p className="text-slate-600">Secure, tracked, and compliant every step of the way.</p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line (Mobile: Hidden, Desktop: Visible) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                            {[
                                { title: 'Patient Pays', desc: 'Secure debit via Processing Partner', icon: '💳' },
                                { title: 'Escrow', desc: 'Held securely in T&B HealthPay Escrow', icon: '🔒' },
                                { title: 'Deduction', desc: 'Platform fees applied automatically', icon: '⚙️' },
                                { title: 'Settlement', desc: 'Funds deposited to Hospital Account', icon: '🏦' }
                            ].map((step, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center flex flex-col items-center">
                                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-2xl mb-4 border border-green-100">
                                        {step.icon}
                                    </div>
                                    <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                                    <p className="text-sm text-slate-500">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 bg-blue-50 border border-blue-100 rounded-lg p-6 flex gap-4 items-start max-w-2xl mx-auto">
                        <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p className="text-sm text-blue-800">
                            <strong>Note:</strong> Instalments are settled per successful transaction. Failed debits may trigger automatic retries or manual intervention, ensuring you never lose track of a payment.
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Pricing;
