import React from 'react'

const BillingRules = () => {
    return (
        <section className="bg-[rgba(55,106,234,0.05)] py-12 px-4 md:px-12">
            <h2 className="text-2xl md:text-4xl font-bold text-primary text-center mb-6">
                Billing Rules & Configurations
            </h2>
            <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
                Configure how your hospital handles billing, retries, and instalments.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md w-full md:w-[30%]">
                    <h3 className="font-bold text-lg mb-2 text-brandGreen">Retry Logic</h3>
                    <p className="text-sm text-gray-600">
                        Automatically retry failed payments 3 times before manual intervention is required.
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded">Active</span>
                        <button className="text-primary text-sm font-medium hover:underline">Edit</button>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md w-full md:w-[30%]">
                    <h3 className="font-bold text-lg mb-2 text-brandGreen">Instalment Plans</h3>
                    <p className="text-sm text-gray-600">
                        Allow patients to split bills over 3 to 6 months with 2% interest.
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded">Active</span>
                        <button className="text-primary text-sm font-medium hover:underline">Config</button>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md w-full md:w-[30%]">
                    <h3 className="font-bold text-lg mb-2 text-brandGreen">Notification Alerts</h3>
                    <p className="text-sm text-gray-600">
                        Send SMS and Email alerts to patients 3 days before due date.
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded">Enabled</span>
                        <button className="text-primary text-sm font-medium hover:underline">Manage</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BillingRules
