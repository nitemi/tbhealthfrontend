import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import Button from '../components/Button';
import paymentService from '../services/paymentService';

const SendInvoice = () => {
    const navigate = useNavigate();
    const [invoiceType, setInvoiceType] = useState('single');
    const [patientType, setPatientType] = useState('new'); // 'existing', 'new'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        amount: '',
        description: '',
        downPayment: '',
        frequency: 'Monthly',
        duration: '',
        startDate: '',
        endDate: '',
        dueDate: '',
        patient: {
            fullName: '',
            email: '',
            phoneNumber: ''
        },
        accountDetails: {
            accountNumber: '',
            bankName: '',
            accountName: ''
        }
    });

    const handlePatientChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            patient: { ...prev.patient, [name]: value }
        }));
    };

    const handleAccountChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            accountDetails: { ...prev.accountDetails, [name]: value }
        }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // Split full name into first and last name for the backend
            const nameParts = formData.patient.fullName.trim().split(' ');
            const firstName = nameParts[0] || '';
            const lastName = nameParts.slice(1).join(' ') || '';

            const payload = {
                amount: parseFloat(formData.amount),
                description: formData.description,
                dueDate: formData.dueDate,
                biller_code: "TBHEALTH_01", // Required by PaywithAccount
                meta: {
                    source: "hospital_dashboard",
                    platform: "tbhealthpay"
                },
                patient: {
                    firstName,
                    lastName,
                    email: formData.patient.email,
                    phoneNumber: formData.patient.phoneNumber
                },
                accountDetails: formData.accountDetails
            };

            let response;
            if (invoiceType === 'single' || invoiceType === 'simple') {
                response = await paymentService.createSingleInvoice(payload);
            } else if (invoiceType === 'instalment') {
                payload.downPayment = Number(formData.downPayment);
                payload.frequency = formData.frequency;
                payload.duration = Number(formData.duration);
                response = await paymentService.createInstalmentInvoice(payload);
            } else if (invoiceType === 'subscription') {
                payload.frequency = formData.frequency;
                payload.startDate = formData.startDate;
                payload.endDate = formData.endDate;
                response = await paymentService.createSubscriptionInvoice(payload);
            }

            setSuccess('Invoice created successfully!');
            setTimeout(() => navigate('/dashboard/invoices'), 2000);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to create invoice. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const paymentTypes = [
        {
            id: 'single',
            title: 'Single payment',
            description: 'One-time payment of the full amount',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="1.5" />
                    <line x1="2" y1="10" x2="22" y2="10" strokeWidth="1.5" />
                </svg>
            )
        },
        {
            id: 'instalment',
            title: 'Instalment Plan',
            description: 'Spread payments over time',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M4 6h16M4 12h16m-7 6h7" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M4 18h4" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            )
        },
        {
            id: 'subscription',
            title: 'Subscription',
            description: 'Recurring payments',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="1.5" />
                    <line x1="16" y1="2" x2="16" y2="6" strokeWidth="1.5" />
                    <line x1="8" y1="2" x2="8" y2="6" strokeWidth="1.5" />
                    <line x1="3" y1="10" x2="21" y2="10" strokeWidth="1.5" />
                </svg>
            )
        },
        {
            id: 'simple',
            title: 'Simple Payment',
            description: 'One-time payment of the full amount',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="1.5" />
                    <line x1="2" y1="10" x2="22" y2="10" strokeWidth="1.5" />
                </svg>
            )
        }
    ];

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto pb-10">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-brandGreen">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </span>
                        <h1 className="text-xl font-bold text-gray-900">Create New Invoice</h1>
                    </div>
                    <p className="text-gray-500 text-sm">Generate an invoice for an existing or new patient with flexible payment options</p>
                </div>

                {error && <div className="mb-6 p-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">{error}</div>}
                {success && <div className="mb-6 p-4 text-sm text-green-700 bg-green-100 rounded-lg border border-green-200">{success}</div>}

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Patient Section */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </span>
                            <h2 className="text-sm font-bold text-gray-900">Patient</h2>
                        </div>

                        {/* Patient Toggle */}
                        <div className="bg-gray-100 p-1 rounded-lg inline-flex mb-6">
                            <button
                                type="button"
                                onClick={() => setPatientType('existing')}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${patientType === 'existing' ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                Existing Patient
                            </button>
                            <button
                                type="button"
                                onClick={() => setPatientType('new')}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${patientType === 'new' ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                New Patient
                            </button>
                        </div>

                        {patientType === 'new' ? (
                            <div className="bg-gray-50/50 p-6 rounded-xl border border-gray-100">
                                <p className="text-xs text-gray-500 mb-4 flex items-center gap-2">
                                    <span className="text-gray-400">+</span> Enter new patient details
                                </p>

                                <div className="space-y-4">
                                    {/* Full Name */}
                                    <div>
                                        <label className="block text-sm font-bold text-gray-900 mb-1.5">Full Name *</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.patient.fullName}
                                            onChange={handlePatientChange}
                                            placeholder="Patient's full name"
                                            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                            required
                                        />
                                    </div>

                                    {/* Email & Phone Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-900 mb-1.5">Email *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.patient.email}
                                                onChange={handlePatientChange}
                                                placeholder="email@example.com"
                                                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-900 mb-1.5">Phone*</label>
                                            <input
                                                type="tel"
                                                name="phoneNumber"
                                                value={formData.patient.phoneNumber}
                                                onChange={handlePatientChange}
                                                placeholder="+234 801 234 5678"
                                                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="relative">
                                <select
                                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400 text-gray-600 appearance-none"
                                >
                                    <option value="" disabled selected>Choose a patient</option>
                                    <option value="1">John Doe - john@example.com</option>
                                    <option value="2">Jane Smith - jane@test.com</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        )}
                    </section>

                    {/* Invoice Description */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </span>
                            <h2 className="text-sm font-bold text-gray-900">Invoice Description</h2>
                        </div>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="2"
                            placeholder="E.g General Consultation, Lab Tests, Surgery...."
                            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400 resize-none"
                            required
                        ></textarea>
                    </section>

                    {/* Total Amount */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </span>
                            <h2 className="text-sm font-bold text-gray-900">Total Amount (#)</h2>
                        </div>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">#</span>
                            <input
                                type="number"
                                name="amount"
                                value={formData.amount}
                                onChange={handleChange}
                                placeholder="0"
                                className="w-full bg-white border border-gray-200 rounded-lg pl-8 pr-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                required
                            />
                        </div>
                    </section>

                    {/* Payment Type */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                            </span>
                            <h2 className="text-sm font-bold text-gray-900">Payment Type</h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                            {paymentTypes.map((type) => (
                                <div
                                    key={type.id}
                                    onClick={() => setInvoiceType(type.id)}
                                    className={`cursor-pointer p-4 rounded-xl border transition-all h-full flex flex-col justify-between ${invoiceType === type.id
                                        ? 'border-brandGreen bg-green-50/30 ring-1 ring-brandGreen'
                                        : 'border-gray-200 bg-white hover:border-gray-300'
                                        }`}
                                >
                                    <div className={`mb-3 w-10 h-10 rounded-lg flex items-center justify-center ${invoiceType === type.id ? 'bg-brandGreen text-white' : 'bg-gray-100 text-gray-500'
                                        }`}>
                                        {type.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-gray-900 mb-1">{type.title}</h3>
                                        <p className="text-xs text-gray-500 leading-tight">{type.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Additional Inputs for Instalment/Subscription */}
                        {(invoiceType === 'instalment' || invoiceType === 'subscription') && (
                            <div className="mt-6 p-6 bg-gray-50/80 rounded-xl border border-gray-100">
                                <div className="flex items-center gap-2 mb-6 text-gray-500">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                    </svg>
                                    <span className="text-xs font-medium">
                                        {invoiceType === 'subscription' ? 'Configure subscription billing cycle' : 'Configure instalment plan details'}
                                    </span>
                                </div>

                                {invoiceType === 'subscription' ? (
                                    <>
                                        <div className="mb-6">
                                            <label className="block text-sm font-bold text-gray-900 mb-1.5">Billing Frequency *</label>
                                            <select
                                                name="frequency"
                                                value={formData.frequency}
                                                onChange={handleChange}
                                                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen text-gray-600"
                                            >
                                                <option value="Daily">Daily</option>
                                                <option value="Weekly">Weekly</option>
                                                <option value="Monthly">Monthly</option>
                                                <option value="Yearly">Yearly</option>
                                            </select>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-bold text-gray-900 mb-1.5">Start Date</label>
                                                <div className="relative">
                                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                    </span>
                                                    <input
                                                        type="date"
                                                        name="startDate"
                                                        value={formData.startDate}
                                                        onChange={handleChange}
                                                        className="w-full bg-white border border-gray-200 rounded-lg pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400 text-gray-600"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-gray-900 mb-1.5">End Date</label>
                                                <div className="relative">
                                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                    </span>
                                                    <input
                                                        type="date"
                                                        name="endDate"
                                                        value={formData.endDate}
                                                        onChange={handleChange}
                                                        className="w-full bg-white border border-gray-200 rounded-lg pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400 text-gray-600"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        {/* Instalment UI */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                            <div>
                                                <label className="block text-sm font-bold text-gray-900 mb-1.5">
                                                    Number of instalments *
                                                </label>
                                                <input
                                                    type="number"
                                                    name="duration"
                                                    value={formData.duration}
                                                    onChange={handleChange}
                                                    placeholder="3"
                                                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-bold text-gray-900 mb-1.5">Frequency *</label>
                                                <select
                                                    name="frequency"
                                                    value={formData.frequency}
                                                    onChange={handleChange}
                                                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen text-gray-600"
                                                >
                                                    <option value="Daily">Daily</option>
                                                    <option value="Weekly">Weekly</option>
                                                    <option value="Monthly">Monthly</option>
                                                    <option value="Yearly">Yearly</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-900 mb-1.5">Down Payment</label>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">#</span>
                                                <input
                                                    type="number"
                                                    name="downPayment"
                                                    value={formData.downPayment}
                                                    onChange={handleChange}
                                                    placeholder="0"
                                                    className="w-full bg-white border border-gray-200 rounded-lg pl-8 pr-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </section>

                    {/* Account Details (Instalment & Subscription) */}
                    {(invoiceType === 'instalment' || invoiceType === 'subscription') && (
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-gray-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                    </svg>
                                </span>
                                <h2 className="text-sm font-bold text-gray-900">Account Details</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1.5">Account Number</label>
                                    <input
                                        type="text"
                                        name="accountNumber"
                                        value={formData.accountDetails.accountNumber}
                                        onChange={handleAccountChange}
                                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1.5">Bank Name</label>
                                    <input
                                        type="text"
                                        name="bankName"
                                        value={formData.accountDetails.bankName}
                                        onChange={handleAccountChange}
                                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1.5">Account Name</label>
                                <input
                                    type="text"
                                    name="accountName"
                                    value={formData.accountDetails.accountName}
                                    onChange={handleAccountChange}
                                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400"
                                />
                            </div>
                        </section>
                    )}

                    {/* Due Date or First Payment Date */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </span>
                            <h2 className="text-sm font-bold text-gray-900">
                                {(invoiceType === 'instalment' || invoiceType === 'subscription') ? 'First Payment Date' : 'Due Date'}
                            </h2>
                        </div>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </span>
                            <input
                                type="date"
                                name="dueDate"
                                value={formData.dueDate}
                                onChange={handleChange}
                                placeholder="Select a date"
                                className="w-full bg-white border border-brandGreen/50 rounded-lg pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-brandGreen focus:ring-1 focus:ring-brandGreen placeholder-gray-400 text-gray-600"
                            />
                        </div>
                    </section>

                    {/* Footer Actions */}
                    <div className="pt-8 flex items-center justify-end gap-4 mt-8">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="px-6 py-2.5 rounded-lg border border-brandGreen text-brandGreen font-bold text-sm hover:bg-green-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <Button
                            text={loading ? 'Processing...' : 'Create Invoice'}
                            disabled={loading}
                        />
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default SendInvoice;
