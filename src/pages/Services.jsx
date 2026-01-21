import React, { useRef, useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import one from '../assets/icons/one.svg'
import two from '../assets/icons/two.svg'
import three from '../assets/icons/three.svg'
import four from '../assets/icons/four.svg'
import five from '../assets/icons/five.svg'
import six from '../assets/icons/six.svg'

const Services = () => {
    const [inView, setInView] = useState(false)
    const elementRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.1 }
        )
        if (elementRef.current) observer.observe(elementRef.current)
        return () => { if (elementRef.current) observer.unobserve(elementRef.current) }
    }, [])

    const features = [
        {
            icon: (
                <svg className="w-12 h-12 text-brandGreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
            ),
            title: "Payment Request & Invoicing",
            desc: "Generate secure invoices and request payments from patients or insurance providers.",
        },
        {
            icon: (
                <svg className="w-12 h-12 text-brandGreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                </svg>
            ),
            title: "Mandate Authorization",
            desc: "Enable patients to authorize one-off or recurring direct debit payments seamlessly.",
        },
        {
            icon: (
                <svg className="w-12 h-12 text-brandGreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 4v6h-6" />
                    <path d="M1 20v-6h6" />
                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
            ),
            title: "Automated Debit & Retry",
            desc: "Automatic retries on failed payments to ensure consistent cashflow for hospitals.",
        },
        {
            icon: (
                <svg className="w-12 h-12 text-brandGreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
            ),
            title: "Escrow & Settlement",
            desc: "Secure escrow management with transparent settlement reporting for hospitals.",
        },
        {
            icon: (
                <svg className="w-12 h-12 text-brandGreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                </svg>
            ),
            title: "Reconciliation Engine",
            desc: "Easily reconcile all transactions and instalments in one dashboard.",
        },
        {
            icon: (
                <svg className="w-12 h-12 text-brandGreen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
            ),
            title: "Payment & Revenue Analytics",
            desc: "Monitor KPIs, track trends, and generate reports to optimize hospital revenue.",
        },
    ]

    return (
        <div className="mt-24 sm:mt-32">
            <Navbar />

            <div className="text-center p-4">
                <h2 className="text-3xl sm:text-5xl font-bold text-primary">
                    Explore our Platform Features
                </h2>
                <p className="text-xl font-light mt-4 sm:w-3/4 mx-auto">
                    Streamline hospital payment management and enhance operational efficiency with T&B HealthPay.
                </p>
            </div>

            <div className="flex gap-12 flex-wrap justify-center items-start w-4/5 sm:w-[95%] mx-auto my-8">
                {features.map((f, i) => (
                    <div
                        key={i}
                        ref={i === 0 ? elementRef : null}
                        className={`sm:w-[45%] md:w-[40%] lg:w-[30%] border-bcolor bg-servicecolor border-2 rounded-lg shadow-xl flex flex-col justify-center items-center gap-2 py-20 px-8 h-[350px] max-h-[400px] transition-opacity duration-500 ${inView ? 'animate-bounceOnce' : 'opacity-70'}`}
                    >
                        {f.icon}
                        <h3 className="text-2xl font-bold text-black text-left">{f.title}</h3>
                        <p className="text-left text-xl font-light">{f.desc}</p>
                    </div>
                ))}
            </div>

            <Footer />
        </div>
    )
}

export default Services
