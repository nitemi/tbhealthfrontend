import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Blog from './pages/Blog'
import Pricing from './pages/Pricing'
import Register from './pages/Register'
import HospitalRegistration from './pages/HospitalRegistration'
import VerifyEmail from './pages/VerifyEmail'
import Login from './pages/Login'
import HospitalDashboard from './pages/HospitalDashboard'
import Patients from './pages/Patients'
import Invoices from './pages/Invoices'
import Payments from './pages/Payments'
import Settings from './pages/Settings'
import AddNewPatient from './pages/AddNewPatient'
import SendInvoice from './pages/SendInvoice'
import Reports from './pages/Reports'
import RetryFailed from './pages/RetryFailed'
import MerchantSetup from './pages/MerchantSetup'
import Contact from './pages/Contact'
import PatientRegistration from './pages/PatientRegistration'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import SuperAdminDashboard from './pages/SuperAdminDashboard'
import SuperAdminHospitals from './pages/SuperAdminHospitals'
import SuperAdminTransactions from './pages/SuperAdminTransactions'
import SuperAdminBillerRules from './pages/SuperAdminBillerRules'
import SuperAdminRevenue from './pages/SuperAdminRevenue'
import SuperAdminLogs from './pages/SuperAdminLogs'
import ConfirmEmail from './pages/ConfirmEmail'
import PatientMandates from './pages/PatientMandates'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Services />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsAndConditions />} />
      <Route path="/confirm-email" element={<ConfirmEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/dashboard/patients/:patientId/mandates" element={<PatientMandates />} />
      <Route path="/about" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register/hospital" element={<HospitalRegistration />} />
      <Route path="/register/patient" element={<PatientRegistration />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<HospitalDashboard />} />
      <Route path="/super-admin" element={<SuperAdminDashboard />} />
      <Route path="/super-admin/hospitals" element={<SuperAdminHospitals />} />
      <Route path="/super-admin/transactions" element={<SuperAdminTransactions />} />
      <Route path="/super-admin/rules" element={<SuperAdminBillerRules />} />
      <Route path="/super-admin/revenue" element={<SuperAdminRevenue />} />
      <Route path="/super-admin/logs" element={<SuperAdminLogs />} />
      <Route path="/dashboard/patients" element={<Patients />} />
      <Route path="/dashboard/invoices" element={<Invoices />} />
      <Route path="/dashboard/payments" element={<Payments />} />
      <Route path="/dashboard/settings" element={<Settings />} />
      <Route path="/dashboard/merchant-setup" element={<MerchantSetup />} />
      <Route path="/dashboard/new-patient" element={<AddNewPatient />} />
      <Route path="/dashboard/send-invoice" element={<SendInvoice />} />
      <Route path="/dashboard/reports" element={<Reports />} />
      <Route path="/dashboard/retry-failed" element={<RetryFailed />} />
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  )
}

export default App
