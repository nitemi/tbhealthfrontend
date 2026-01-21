import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import hospitalService from '../services/hospitalService';
import userService from '../services/userService';
import settingsService from '../services/settingsService';
import InputField from '../components/InputField';
import Button from '../components/Button';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Profile State
    const [profileData, setProfileData] = useState({
        hospitalName: '',
        address: '',
        phoneNumber: ''
    });

    // Security State
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // User Management State
    const [staff, setStaff] = useState([]);
    const [roles, setRoles] = useState([]);
    const [showAddStaff, setShowAddStaff] = useState(false);
    const [newStaff, setNewStaff] = useState({
        firstName: '',
        lastName: '',
        email: '',
        role: ''
    });

    useEffect(() => {
        if (activeTab === 'profile') fetchProfile();
        if (activeTab === 'users') {
            fetchStaff();
            fetchRoles();
        }
    }, [activeTab]);

    const fetchProfile = async () => {
        try {
            const data = await hospitalService.getProfile();
            setProfileData({
                hospitalName: data.hospitalName || '',
                address: data.address || '',
                phoneNumber: data.phoneNumber || ''
            });
        } catch (err) {
            console.error('Error fetching profile:', err);
        }
    };

    const fetchStaff = async () => {
        try {
            const data = await userService.getStaffList();
            setStaff(data);
        } catch (err) {
            console.error('Error fetching staff:', err);
        }
    };

    const fetchRoles = async () => {
        try {
            const data = await userService.getRoles();
            setRoles(data);
        } catch (err) {
            console.error('Error fetching roles:', err);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            await hospitalService.updateProfile(profileData);
            setSuccess('Profile updated successfully!');
        } catch (err) {
            setError('Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            await settingsService.changePassword({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });
            setSuccess('Password changed successfully!');
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setError('Failed to change password.');
        } finally {
            setLoading(false);
        }
    };

    const handleAddStaff = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await userService.createStaff(newStaff);
            setSuccess('Staff member added successfully!');
            setShowAddStaff(false);
            fetchStaff();
        } catch (err) {
            setError('Failed to add staff member.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
                <p className="text-gray-500 text-sm mt-1">Manage hospital profile and system preferences.</p>
            </div>

            {error && <div className="mb-6 p-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">{error}</div>}
            {success && <div className="mb-6 p-4 text-sm text-green-700 bg-green-100 rounded-lg border border-green-200">{success}</div>}

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Navigation for Settings */}
                <div className="lg:w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <nav className="flex flex-col">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`px-4 py-3 text-left text-sm font-bold border-l-4 transition-colors ${activeTab === 'profile'
                                    ? 'border-brandGreen bg-green-50 text-brandGreen'
                                    : 'border-transparent text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                Hospital Profile
                            </button>
                            <button
                                onClick={() => setActiveTab('users')}
                                className={`px-4 py-3 text-left text-sm font-bold border-l-4 transition-colors ${activeTab === 'users'
                                    ? 'border-brandGreen bg-green-50 text-brandGreen'
                                    : 'border-transparent text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                Staff Management
                            </button>
                            <button
                                onClick={() => setActiveTab('security')}
                                className={`px-4 py-3 text-left text-sm font-bold border-l-4 transition-colors ${activeTab === 'security'
                                    ? 'border-brandGreen bg-green-50 text-brandGreen'
                                    : 'border-transparent text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                Security
                            </button>
                        </nav>
                    </div>
                </div>

                {/* Main Settings Content */}
                <div className="flex-grow">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                        {activeTab === 'profile' && (
                            <form onSubmit={handleProfileUpdate}>
                                <h2 className="text-lg font-bold text-gray-800 mb-6 font-primary">Hospital Information</h2>
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField
                                            label="Hospital Name"
                                            value={profileData.hospitalName}
                                            onChange={(e) => setProfileData({ ...profileData, hospitalName: e.target.value })}
                                            required
                                        />
                                        <InputField
                                            label="Phone Number"
                                            value={profileData.phoneNumber}
                                            onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                                            required
                                        />
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                                            <textarea
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brandGreen h-24"
                                                value={profileData.address}
                                                onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                                                required
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-gray-100 flex justify-end font-primary">
                                        <Button text={loading ? 'Saving...' : 'Save Changes'} disabled={loading} />
                                    </div>
                                </div>
                            </form>
                        )}

                        {activeTab === 'users' && (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-lg font-bold text-gray-800">Staff Members</h2>
                                    <button
                                        onClick={() => setShowAddStaff(true)}
                                        className="bg-brandGreen text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-opacity-90"
                                    >
                                        + Add Staff
                                    </button>
                                </div>

                                {showAddStaff && (
                                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                                        <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
                                            <div className="flex justify-between items-center mb-6">
                                                <h3 className="text-xl font-bold">Add New Staff</h3>
                                                <button onClick={() => setShowAddStaff(false)} className="text-gray-400 hover:text-gray-600">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                </button>
                                            </div>
                                            <form onSubmit={handleAddStaff} className="space-y-4">
                                                <div className="grid grid-cols-2 gap-4">
                                                    <InputField label="First Name" required value={newStaff.firstName} onChange={(e) => setNewStaff({ ...newStaff, firstName: e.target.value })} />
                                                    <InputField label="Last Name" required value={newStaff.lastName} onChange={(e) => setNewStaff({ ...newStaff, lastName: e.target.value })} />
                                                </div>
                                                <InputField label="Email Address" type="email" required value={newStaff.email} onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })} />
                                                <div>
                                                    <label className="block text-sm font-bold text-gray-700 mb-2">Role</label>
                                                    <select
                                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brandGreen bg-white"
                                                        value={newStaff.role}
                                                        onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                                                        required
                                                    >
                                                        <option value="">Select Role</option>
                                                        {roles.map(role => <option key={role.name} value={role.name}>{role.name}</option>)}
                                                        <option value="Admin">Admin</option>
                                                        <option value="Billing Officer">Billing Officer</option>
                                                    </select>
                                                </div>
                                                <div className="pt-4">
                                                    <Button text={loading ? 'Adding...' : 'Add Staff Member'} disabled={loading} className="w-full" />
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                )}

                                <div className="divide-y divide-gray-100">
                                    {staff.length > 0 ? staff.map((member) => (
                                        <div key={member.id} className="py-4 flex justify-between items-center">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-brandGreen font-bold">
                                                    {member.firstName[0]}{member.lastName[0]}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-800">{member.firstName} {member.lastName}</p>
                                                    <p className="text-sm text-gray-500 font-medium">{member.email}</p>
                                                </div>
                                            </div>
                                            <span className="bg-green-50 text-brandGreen text-xs font-bold px-2 py-1 rounded-full">{member.role}</span>
                                        </div>
                                    )) : (
                                        <div className="py-12 text-center text-gray-400">
                                            No staff members found.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <form onSubmit={handlePasswordChange}>
                                <h2 className="text-lg font-bold text-gray-800 mb-6">Security Settings</h2>
                                <div className="space-y-6 max-w-md">
                                    <InputField
                                        label="Current Password"
                                        type="password"
                                        value={passwordData.currentPassword}
                                        onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                        required
                                    />
                                    <InputField
                                        label="New Password"
                                        type="password"
                                        value={passwordData.newPassword}
                                        onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                        required
                                    />
                                    <InputField
                                        label="Confirm New Password"
                                        type="password"
                                        value={passwordData.confirmPassword}
                                        onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                        required
                                    />
                                    <div className="pt-4">
                                        <Button text={loading ? 'Updating...' : 'Update Password'} disabled={loading} />
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Settings;

