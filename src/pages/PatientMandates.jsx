import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import paymentService from '../services/paymentService';

const PatientMandates = () => {
    const { patientId } = useParams();
    const navigate = useNavigate();
    const [mandates, setMandates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMandates = async () => {
            try {
                const data = await paymentService.getMandates(patientId);
                setMandates(data || []);
            } catch (err) {
                console.error('Error fetching mandates:', err);
                setError('Failed to load mandates for this patient.');
                // Fallback mock data
                setMandates([
                    { id: 'MND-882', type: 'Direct Debit', status: 'Active', bank: 'Zenith Bank', account: '1022****44', expiry: '2027-12-31', limit: 250000 },
                    { id: 'MND-441', type: 'Card Token', status: 'Expired', bank: 'Access Bank', account: '4321****11', expiry: '2024-01-10', limit: 50000 }
                ]);
            } finally {
                setLoading(false);
            }
        };

        if (patientId) fetchMandates();
    }, [patientId]);

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-4 text-sm font-bold"
                        >
                            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5m7-7l-7 7 7 7"></path></svg>
                            Back to Patients
                        </button>
                        <h1 className="text-2xl font-bold text-gray-900">Direct Debit Mandates</h1>
                        <p className="text-gray-500 text-sm mt-1">Authorized collection mandates for Patient ID: <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-700">{patientId}</span></p>
                    </div>
                    <button className="bg-[#25A986] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-[#25A986]/20 hover:scale-[1.02] transition-transform">
                        Request New Mandate
                    </button>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-medium">
                        {error}
                    </div>
                )}

                <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-black tracking-widest border-b border-gray-100">
                                    <th className="px-8 py-5">Mandate ID</th>
                                    <th className="px-8 py-5">Type / Source</th>
                                    <th className="px-8 py-5">Status</th>
                                    <th className="px-8 py-5">Collection Limit</th>
                                    <th className="px-8 py-5">Expiry</th>
                                    <th className="px-8 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="py-20 text-center">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#25A986] mx-auto"></div>
                                        </td>
                                    </tr>
                                ) : mandates.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="py-20 text-center text-gray-400 font-medium">No active mandates found for this patient.</td>
                                    </tr>
                                ) : mandates.map((mandate) => (
                                    <tr key={mandate.id} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-8 py-6">
                                            <p className="font-bold text-gray-900 text-sm">{mandate.id}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-lg bg-[#Eafbf6] text-[#25A986] flex items-center justify-center">
                                                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-gray-800">{mandate.bank}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase">{mandate.account}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${mandate.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {mandate.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 font-bold text-gray-700 text-sm">
                                            ₦{mandate.limit.toLocaleString()}
                                        </td>
                                        <td className="px-8 py-6 text-sm text-gray-400 font-medium">
                                            {mandate.expiry}
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button className="text-gray-400 hover:text-red-500 transition-colors p-2">
                                                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-8 p-6 bg-[#1E293B] rounded-[2rem] text-white flex items-center gap-6 shadow-xl shadow-gray-200/50">
                    <div className="w-14 h-14 bg-[#25A986]/20 text-[#25A986] rounded-2xl flex items-center justify-center flex-shrink-0 animate-pulse">
                        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg">Secure Mandate Management</h4>
                        <p className="text-gray-400 text-xs leading-relaxed max-w-lg">Mandates authorize TBHealth Pay to collect payments directly from the patient's account based on their installment plan. All mandates are bank-verified and protected under standard banking regulations.</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PatientMandates;
