import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />

            {/* Header Section */}
            <section className="bg-primary text-white pt-32 pb-20 px-6 mt-20">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-lg opacity-80">Last updated: January 23, 2026</p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto prose prose-teal lg:prose-lg prose-headings:text-primary">
                    <div className="bg-gray-50 p-8 md:p-12 rounded-[2rem] border border-gray-100 shadow-sm text-gray-700 leading-relaxed">

                        <h2 className="text-2xl font-bold text-primary mb-6">1. Introduction</h2>
                        <p className="mb-6">
                            Welcome to TBHealth Pay. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us at support@tbhealthpay.com.
                        </p>

                        <h2 className="text-2xl font-bold text-primary mb-6">2. Information We Collect</h2>
                        <p className="mb-4 font-semibold">We collect personal information that you provide to us, such as:</p>
                        <ul className="list-disc pl-6 mb-6 space-y-2">
                            <li>Name and Contact Data (Email address, phone number, etc.)</li>
                            <li>Credentials (Passwords and similar security information)</li>
                            <li>Payment Data (Information necessary to process your payments, such as bank account details)</li>
                            <li>Facility Information (Hospital name, RC number, Tax ID)</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-primary mb-6">3. How We Use Your Information</h2>
                        <p className="mb-4">We use personal information collected via our platform for a variety of business purposes described below:</p>
                        <ul className="list-disc pl-6 mb-6 space-y-2">
                            <li>To facilitate account creation and logon process.</li>
                            <li>To process payments and settlements.</li>
                            <li>To send administrative information to you.</li>
                            <li>To fulfill and manage your orders and transactions.</li>
                            <li>To protect our Services and ensure security.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-primary mb-6">4. Sharing Your Information</h2>
                        <p className="mb-6">
                            We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We work with third-party payment processors (like PayWithAccount) to facilitate secure transactions.
                        </p>

                        <h2 className="text-2xl font-bold text-primary mb-6">5. Data Security</h2>
                        <p className="mb-6">
                            We use appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure.
                        </p>

                        <h2 className="text-2xl font-bold text-primary mb-6">6. Your Privacy Rights</h2>
                        <p className="mb-6">
                            In some regions, such as Nigeria (under NDPR), you have certain rights under applicable data protection laws. These may include the right (i) to request access and obtain a copy of your personal information, (ii) to request rectification or erasure; (iii) to restrict the processing of your personal information; and (iv) if applicable, to data portability.
                        </p>

                        <h2 className="text-2xl font-bold text-primary mb-6">7. Updates to This Policy</h2>
                        <p className="mb-6">
                            We may update this privacy policy from time to time. The updated version will be indicated by an updated "Last updated" date and the updated version will be effective as soon as it is accessible.
                        </p>

                        <h2 className="text-2xl font-bold text-primary mb-6">8. Contact Us</h2>
                        <p>
                            If you have questions or comments about this policy, you may email us at <strong>legal@tbhealthpay.com</strong>.
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default PrivacyPolicy
