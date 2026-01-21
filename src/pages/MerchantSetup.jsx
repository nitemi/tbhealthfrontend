import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import InputField from '../components/InputField';
import Button from '../components/Button';
import merchantService from '../services/merchantService';

const MerchantSetup = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        businessName: '',
        rcNumber: '',
        settlementAccount: '',
        bankCode: '',
        taxId: '',
        address: ''
    });

    useEffect(() => {
        fetchStatus();
    }, []);

    const fetchStatus = async () => {
        try {
            const data = await merchantService.getMerchantStatus();
            setStatus(data);
            if (data && data.businessName) {
                setFormData({
                    businessName: data.businessName,
                    rcNumber: data.rcNumber,
                    settlementAccount: data.settlementAccount,
                    bankCode: data.bankCode,
                    taxId: data.taxId,
                    address: data.address
                });
            }
        } catch (err) {
            console.error('Error fetching merchant status:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            await merchantService.createMerchant(formData);
            setSuccess('Merchant setup submitted successfully! Our team will review your application.');
            fetchStatus();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit merchant details. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brandGreen"></div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Merchant Setup</h1>
                    <p className="text-gray-500 text-sm mt-1">Configure your settlement account and business details to start accepting payments.</p>
                </div>

                {status?.status === 'Verified' && (
                    <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-2xl flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-green-800 text-lg">Merchant Verified</h3>
                            <p className="text-green-700 text-sm">Your account is fully set up to receive settlements.</p>
                        </div>
                    </div>
                )}

                {status?.status === 'Pending' && (
                    <div className="mb-8 p-6 bg-yellow-50 border border-yellow-200 rounded-2xl flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-yellow-800 text-lg">Verification Pending</h3>
                            <p className="text-yellow-700 text-sm">We are currently reviewing your merchant application. This usually takes 24-48 hours.</p>
                        </div>
                    </div>
                )}

                {(!status || status.status === 'None') && (
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        {error && <div className="mb-6 p-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">{error}</div>}
                        {success && <div className="mb-6 p-4 text-sm text-green-700 bg-green-100 rounded-lg border border-green-200">{success}</div>}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField
                                    label="Business/Legal Name"
                                    name="businessName"
                                    placeholder="Enter legal entity name"
                                    value={formData.businessName}
                                    onChange={handleChange}
                                    required
                                />
                                <InputField
                                    label="RC Number"
                                    name="rcNumber"
                                    placeholder="e.g., RC 123456"
                                    value={formData.rcNumber}
                                    onChange={handleChange}
                                    required
                                />
                                <InputField
                                    label="Settlement Account Number"
                                    name="settlementAccount"
                                    placeholder="10-digit account number"
                                    value={formData.settlementAccount}
                                    onChange={handleChange}
                                    required
                                />
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Settlement Bank</label>
                                    <select
                                        name="bankCode"
                                        value={formData.bankCode}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brandGreen bg-white"
                                        required
                                    >
                                        <option value="">Select Bank</option>
                                        <option value="044">Access Bank</option>
                                        <option value="050">Ecobank</option>
                                        <option value="070">Fidelity Bank</option>
                                        <option value="011">First Bank</option>
                                        <option value="058">GTBank</option>
                                        <option value="232">Sterling Bank</option>
                                        <option value="032">Union Bank</option>
                                        <option value="033">United Bank for Africa (UBA)</option>
                                        <option value="215">Zenith Bank</option>
                                    </select>
                                </div>
                                <InputField
                                    label="Tax ID"
                                    name="taxId"
                                    placeholder="Enter TIN"
                                    value={formData.taxId}
                                    onChange={handleChange}
                                    required
                                />
                                <InputField
                                    label="Business Address"
                                    name="address"
                                    placeholder="Full business address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="pt-6 border-t border-gray-100 flex justify-end">
                                <Button
                                    text={submitting ? 'Submitting...' : 'Submit Merchant Application'}
                                    disabled={submitting}
                                />
                            </div>
                        </form>
                    </div>
                )}

                {(status?.status === 'Verified' || status?.status === 'Pending') && (
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 opacity-75 pointer-events-none">
                        <h3 className="text-lg font-bold text-gray-800 mb-6">Submitted Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 text-sm">
                            <div><span className="text-gray-500">Business Name:</span> <span className="font-medium">{formData.businessName}</span></div>
                            <div><span className="text-gray-500">RC Number:</span> <span className="font-medium">{formData.rcNumber}</span></div>
                            <div><span className="text-gray-500">Account Number:</span> <span className="font-medium">{formData.settlementAccount}</span></div>
                            <div><span className="text-gray-500">Bank Code:</span> <span className="font-medium">{formData.bankCode}</span></div>
                            <div><span className="text-gray-500">Tax ID:</span> <span className="font-medium">{formData.taxId}</span></div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default MerchantSetup;
