import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

// Changed extensions to .svg as placeholders were created
import pattern from '../assets/pattern.webp'
import mockup from '../assets/mockup.webp'

import doctor from '../assets/doctor.webp'
import sarah from '../assets/sarah.webp'
import michael from '../assets/michael.webp'
import star from '../assets/star.webp'

import CountUp from '../components/CountUp'
import Button from '../components/Button'

const Home = () => {
    return (
        <div className="flex flex-col">
            <Navbar />

            {/* HERO */}
            <section className="relative bg-primary text-white py-20 mt-20 overflow-hidden">
                <h1 className="text-2xl md:text-5xl font-bold text-center md:w-4/5 mx-auto px-4">
                    Smart Healthcare Payments, Simplified
                </h1>

                <p className="text-sm md:text-xl text-center font-light mt-4 md:w-3/4 mx-auto px-6">
                    TBHealth Pay helps hospitals accept payments instantly, manage billing,
                    and ensure secure settlements — all in one powerful platform.
                </p>

                <div className="flex justify-center mt-8">
                    <Link to="/register">
                        <Button cta="Start Accepting Payments" />
                    </Link>
                </div>

                <img
                    src={pattern}
                    alt="background pattern"
                    className="absolute bottom-0 w-full opacity-30"
                />
            </section>

            {/* MOCKUP */}
            <div className="relative flex justify-center">
                <img
                    src={mockup}
                    alt="TBHealth Pay Dashboard"
                    className="w-full max-w-6xl -mt-32 md:-mt-52 animate-oscillate"
                />
            </div>

            {/* STATS */}
            <section className="md:w-3/4 mx-auto flex flex-wrap justify-between mt-32 px-4 gap-y-10">
                <Stat title="Hospitals Onboarded" start={0} end={120} />
                <Stat title="Monthly Transactions" start={0} end={50000} />
                <Stat title="Successful Payments" start={90} end={99} suffix="%" />
                <Stat title="Cities Covered" start={0} end={18} />
            </section>

            {/* FEATURES */}
            <section className="mt-20 px-6 text-center">
                <h2 className="text-2xl md:text-5xl font-bold text-primary">
                    Built for Healthcare Payments
                </h2>
                <p className="mt-6 text-sm md:text-lg font-light md:w-4/5 mx-auto">
                    TBHealth Pay enables hospitals and clinics to collect payments,
                    manage patient bills, split revenue, and hold funds in escrow
                    until services are completed — ensuring trust for both patients
                    and providers.
                </p>
            </section>

            {/* TESTIMONIALS */}
            <section className="bg-[rgba(38,161,129,0.1)] mt-20 py-20">
                <div className="text-center mb-12">
                    <p className="text-sm font-light">TESTIMONIALS</p>
                    <h2 className="text-3xl md:text-5xl font-bold text-primary">
                        Trusted by Healthcare Providers
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row gap-8 w-[90%] mx-auto">
                    <Testimonial
                        img={doctor}
                        text="TBHealth Pay has transformed how we collect payments. No more delays or disputes."
                        name="Dr. Emma Johnson"
                        role="Medical Director"
                        org="Velocare Hospital"
                    />
                    <Testimonial
                        img={sarah}
                        text="The escrow feature gives our patients confidence and improves payment compliance."
                        name="Azuka Gift"
                        role="Finance Manager"
                        org="Alonge Medical Center"
                    />
                    <Testimonial
                        img={michael}
                        text="We now receive payments instantly and reconcile bills effortlessly."
                        name="Dr. Adeniji Femi"
                        role="Clinic Director"
                        org="Modupe Clinic"
                    />
                </div>
            </section>

            {/* CTA */}
            <section className="bg-primary text-white text-center py-20 px-6">
                <h2 className="text-2xl md:text-5xl font-semibold">
                    Start Collecting Payments Today
                </h2>
                <p className="mt-4 text-sm md:text-xl font-light">
                    Join hospitals across Africa using TBHealth Pay for fast, secure healthcare payments.
                </p>
                <div className="mt-8">
                    <Link to="/register">
                        <Button cta="Create Free Account" />
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    )
}

const Stat = ({ title, start, end, suffix = '' }) => (
    <div className="w-[45%] md:w-[22%] text-center">
        <h3 className="text-3xl md:text-5xl font-bold text-black">
            <CountUp start={start} end={end} interval={30} />
            {suffix}
        </h3>
        <p className="text-sm md:text-xl">{title}</p>
    </div>
)

const Testimonial = ({ img, text, name, role, org }) => (
    <div className="bg-white p-6 text-center flex flex-col items-center">
        <img src={img} alt={name} className="rounded-full -mt-20 mb-4" />
        <p className="text-sm font-light">{text}</p>
        <h3 className="mt-4 text-lg font-semibold text-primary">{name}</h3>
        <img src={star} alt="rating" className="w-32 my-2" />
        <p className="text-sm">{role}</p>
        <p className="text-sm font-light">{org}</p>
    </div>
)

export default Home
