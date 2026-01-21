import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// New professional images from generator
import officeImage from '../assets/modern_healthcare_office.png'
import ceoImage from '../assets/female_ceo_headshot.png'
import ctoImage from '../assets/male_cto_headshot.png'
import teamHeader from '../assets/corporate_management_team.png'

const AboutUs = () => {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* HERO SECTION */}
            <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Revolutionizing <span className="text-brandGreen">Healthcare</span> Payments
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        T&B HealthPay is a mission-driven platform dedicated to simplifying medical billing across Africa.
                        We bridge the gap between healthcare providers and patients through secure, transparent, and flexible payment solutions.
                    </p>
                </div>
            </section>

            {/* CORE VALUES / OFFICE PREVIEW */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="rounded-[2.5rem] overflow-hidden shadow-2xl mb-20 relative aspect-[21/9]">
                        <img
                            src={officeImage}
                            alt="Our Modern Office"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
                            <p className="text-white text-2xl font-medium max-w-xl">
                                Innovation driven by empathy. Technology built for humanity.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
                        <div className="bg-white p-12 rounded-[2rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-shadow flex flex-col items-center">
                            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-brandGreen mb-6">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                            </div>
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Our Mission</h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                To eliminate financial barriers in healthcare by providing hospitals with secure,
                                automated, and patient-centric payment systems that ensure no life is lost due to payment delays.
                            </p>
                        </div>

                        <div className="bg-white p-12 rounded-[2rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-shadow flex flex-col items-center">
                            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-brandGreen mb-6">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                            </div>
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Our Vision</h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                To become the financial backbone of Africa's healthcare ecosystem,
                                fostering a future where quality medical care is accessible and affordable for every citizen.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* MANAGEMENT TEAM */}
            <section className="py-24 bg-gray-50 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Leadership</h2>
                        <div className="w-24 h-1 bg-brandGreen mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-4xl mx-auto">
                        <div className="group text-center">
                            <div className="relative mb-8 inline-block">
                                <div className="absolute inset-0 bg-brandGreen rounded-[3rem] rotate-6 group-hover:rotate-0 transition-transform duration-500"></div>
                                <img
                                    src={ceoImage}
                                    alt="CEO"
                                    className="relative w-72 h-80 object-cover rounded-[3rem] shadow-lg grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Chioma Okonkwo</h3>
                            <p className="text-brandGreen font-semibold uppercase tracking-widest text-sm mt-2">Chief Executive Officer</p>
                            <p className="text-gray-500 mt-4 max-w-xs mx-auto text-sm leading-relaxed">
                                A visionary leader with over 15 years of experience in HealthTech and Fintech.
                            </p>
                        </div>

                        <div className="group text-center">
                            <div className="relative mb-8 inline-block">
                                <div className="absolute inset-0 bg-brandGreen rounded-[3rem] -rotate-6 group-hover:rotate-0 transition-transform duration-500"></div>
                                <img
                                    src={ctoImage}
                                    alt="CTO"
                                    className="relative w-72 h-80 object-cover rounded-[3rem] shadow-lg grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Dr. Babajide Williams</h3>
                            <p className="text-brandGreen font-semibold uppercase tracking-widest text-sm mt-2">Chief Technology Officer</p>
                            <p className="text-gray-500 mt-4 max-w-xs mx-auto text-sm leading-relaxed">
                                An expert in secure architecting and AI-driven medical reconciliation systems.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* THE WIDER TEAM */}
            <section className="py-24 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="md:w-1/2">
                            <h2 className="text-4xl font-extrabold text-gray-900 mb-8">The Brilliant Minds Behind the Scenes</h2>
                            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                Our team is composed of passionate developers, designers, and healthcare experts working day and night to build the most secure payment rails for African hospitals.
                            </p>
                            <div className="grid grid-cols-2 gap-8 text-sm font-bold text-gray-500">
                                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-brandGreen rounded-full"></div> Product Management</div>
                                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-brandGreen rounded-full"></div> Secure Engineering</div>
                                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-brandGreen rounded-full"></div> Patient Advocacy</div>
                                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-brandGreen rounded-full"></div> Quality Assurance</div>
                            </div>
                        </div>
                        <div className="md:w-1/2 rounded-[2rem] overflow-hidden shadow-2xl rotate-3">
                            <img src={teamHeader} alt="Wider Team" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default AboutUs

