import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import InputField from '../components/InputField';
import Button from '../components/Button';
import paymentService from '../services/paymentService';

const SendInvoice = () => {
    const navigate = useNavigate();
    const [invoiceType, setInvoiceType] = useState('single'); // 'single', 'instalment', 'subscription'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        amount: '',
        description: '',
        downPayment: '',
        frequency: 'Monthly',
        duration: '',
        patient: {
            firstName: '',
            lastName: '',
            email: '',
            phoneNumber: ''
        }
    });

    const handlePatientChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            patient: { ...prev.patient, [name]: value }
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
            const payload = {
                amount: Number(formData.amount),
                description: formData.description,
                patient: formData.patient
            };

            let response;
            if (invoiceType === 'single') {
                response = await paymentService.createSingleInvoice(payload);
            } else if (invoiceType === 'instalment') {
                payload.downPayment = Number(formData.downPayment);
                payload.frequency = formData.frequency;
                payload.duration = Number(formData.duration);
                response = await paymentService.createInstalmentInvoice(payload);
            } else if (invoiceType === 'subscription') {
                payload.frequency = formData.frequency;
                payload.duration = Number(formData.duration);
                response = await paymentService.createSubscriptionInvoice(payload);
            }

            setSuccess('Invoice created successfully!');
            setTimeout(() => navigate('/dashboard/invoices'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create invoice. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Send New Invoice</h1>
                    <p className="text-gray-500 text-sm mt-1">Create and send a payment request to a patient.</p>
                </div>

                {error && <div className="mb-6 p-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">{error}</div>}
                {success && <div className="mb-6 p-4 text-sm text-green-700 bg-green-100 rounded-lg border border-green-200">{success}</div>}

                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    {/* Invoice Type Selector */}
                    <div className="flex gap-4 mb-8 p-1 bg-gray-50 rounded-xl">
                        {['single', 'instalment', 'subscription'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setInvoiceType(type)}
                                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all capitalize ${invoiceType === type
                                    ? 'bg-white text-brandGreen shadow-sm ring-1 ring-gray-200'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                {type} Payment
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Patient Information */}
                        <section>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Patient Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField
                                    label="First Name"
                                    name="firstName"
                                    placeholder="Enter first name"
                                    value={formData.patient.firstName}
                                    onChange={handlePatientChange}
                                    required
                                />
                                <InputField
                                    label="Last Name"
                                    name="lastName"
                                    placeholder="Enter last name"
                                    value={formData.patient.lastName}
                                    onChange={handlePatientChange}
                                    required
                                />
                                <InputField
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    placeholder="patient@example.com"
                                    value={formData.patient.email}
                                    onChange={handlePatientChange}
                                    required
                                />
                                <InputField
                                    label="Phone Number"
                                    name="phoneNumber"
                                    type="tel"
                                    placeholder="08012345678"
                                    value={formData.patient.phoneNumber}
                                    onChange={handlePatientChange}
                                    required
                                />
                            </div>
                        </section>

                        {/* Payment Details */}
                        <section>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Payment Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField
                                    label="Total Amount (₦)"
                                    name="amount"
                                    type="number"
                                    placeholder="0.00"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    required
                                />
                                <InputField
                                    label="Description"
                                    name="description"
                                    placeholder="e.g. Surgery Fee, Consultation"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                />

                                {invoiceType === 'instalment' && (
                                    <InputField
                                        label="Down Payment (₦)"
                                        name="downPayment"
                                        type="number"
                                        placeholder="0.00"
                                        value={formData.downPayment}
                                        onChange={handleChange}
                                        required
                                    />
                                )}

                                {(invoiceType === 'instalment' || invoiceType === 'subscription') && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                                            <select
                                                name="frequency"
                                                value={formData.frequency}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brandGreen bg-white"
                                            >
                                                <option value="Daily">Daily</option>
                                                <option value="Weekly">Weekly</option>
                                                <option value="Monthly">Monthly</option>
                                                <option value="Yearly">Yearly</option>
                                            </select>
                                        </div>
                                        <InputField
                                            label={invoiceType === 'instalment' ? "Duration (Number of Instalments)" : "Duration (Number of Cycles)"}
                                            name="duration"
                                            type="number"
                                            placeholder="e.g. 6"
                                            value={formData.duration}
                                            onChange={handleChange}
                                            required
                                        />
                                    </>
                                )}
                            </div>
                        </section>

                        <div className="pt-6 flex items-center justify-end gap-4 border-t border-gray-100">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="text-gray-500 font-bold text-sm hover:text-gray-700"
                            >
                                Cancel
                            </button>
                            <Button
                                text={loading ? 'Processing...' : 'Generate & Send Invoice'}
                                disabled={loading}
                            />
                        </div>
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default SendInvoice;

