import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Pricing = () => {

    const transactionFees = [
        {
            label: 'PayWithAccount Fee',
            rate: '1.35%',
            cap: '₦2,000',
            note: 'Deducted per transaction'
        },
        {
            label: 'T&B HealthPay Platform Fee',
            rate: '2–5%',
            cap: '₦100,000',
            note: 'Deducted post-settlement'
        }
    ];

    return (
        <div className='mt-24 sm:mt-32'>
            <Navbar />

            {/* Transaction Fees / Commercials */}
            <div className="flex flex-col items-center justify-center bg-[rgba(55,106,234,0.05)] py-12 px-4">
                <h2 className="text-3xl sm:text-5xl font-bold text-primary text-center mb-4">
                    Transaction Fees & Commercials
                </h2>
                <p className="text-center text-black md:w-3/5 mx-auto mb-8">
                    All patient payments are processed securely via PayWithAccount and T&B HealthPay Escrow.
                    Fees are deducted as per the table below, and funds are settled directly to the hospital account.
                </p>

                <div className="flex flex-col md:flex-row gap-8 mb-8">
                    {transactionFees.map((fee, i) => (
                        <div key={i} className="bg-white p-6 rounded-lg shadow-md w-[300px]">
                            <h3 className="text-xl font-bold text-primary">{fee.label}</h3>
                            <p className="font-semibold text-black mt-2">Rate: {fee.rate}</p>
                            <p className="font-semibold text-black mt-1">Cap: {fee.cap}</p>
                            <p className="text-sm mt-2">{fee.note}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 w-[90%] md:w-3/4 bg-white p-6 rounded-lg shadow-lg text-center text-black">
                    <p>💡 Payment Flow:</p>
                    <ol className="list-decimal ml-6 mt-2 text-left">
                        <li>Patient → PayWithAccount (1.35% fee, ₦2,000 cap)</li>
                        <li>T&B HealthPay Escrow</li>
                        <li>Platform Fee Deduction (2–5%, ₦100,000 cap)</li>
                        <li>Hospital Bank Account</li>
                    </ol>
                    <p className="mt-4 text-sm">
                        Instalments are settled per successful transaction. Failed debits may trigger automatic retries or manual intervention.
                    </p>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Pricing
