import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const TermsAndConditions = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />

            {/* Header Section */}
            <section className="bg-primary text-white pt-32 pb-20 px-6 mt-20">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">Terms and Conditions</h1>
                    <p className="text-lg opacity-80">Last updated: January 23, 2026</p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed">
                    <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100/50">

                        <div className="space-y-12">
                            <section>
                                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm">01</span>
                                    Agreement to Terms
                                </h2>
                                <p>
                                    These Terms of Use constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and TBHealth Pay (“we,” “us” or “our”), concerning your access to and use of our platform.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm">02</span>
                                    Intellectual Property Rights
                                </h2>
                                <p>
                                    Unless otherwise indicated, the platform is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the platform (collectively, the “Content”) are owned or controlled by us.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm">03</span>
                                    User Representations
                                </h2>
                                <p className="mb-4">By using the platform, you represent and warrant that:</p>
                                <ul className="list-disc pl-10 space-y-2 italic text-gray-600">
                                    <li>All registration information you submit will be true, accurate, current, and complete.</li>
                                    <li>You will maintain the accuracy of such information and promptly update it as necessary.</li>
                                    <li>You have the legal capacity and you agree to comply with these Terms of Use.</li>
                                    <li>You are not a minor in the jurisdiction in which you reside.</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm">04</span>
                                    Prohibited Activities
                                </h2>
                                <p>
                                    You may not access or use the platform for any purpose other than that for which we make the platform available. The platform may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm">05</span>
                                    Payment and Settlements
                                </h2>
                                <p>
                                    TBHealth Pay acts as a facilitator for healthcare payments. For hospitals, settlements are processed according to the defined rules and timing (typically T+1). For patients, installment plans are subject to hospital approval and specific credit-related criteria.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm">06</span>
                                    Limitation of Liability
                                </h2>
                                <p>
                                    In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the platform.
                                </p>
                            </section>

                            <section className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
                                <h2 className="text-2xl font-bold text-primary mb-4">Contact Us</h2>
                                <p>
                                    If you have any questions or concerns regarding these Terms and Conditions, please contact our legal team at:
                                </p>
                                <p className="mt-4 font-bold text-primary">legal@tbhealthpay.com</p>
                            </section>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default TermsAndConditions
