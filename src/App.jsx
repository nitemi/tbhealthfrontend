import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Blog from './pages/Blog'
import Pricing from './pages/Pricing'
import Register from './pages/Register'
import HospitalRegistration from './pages/HospitalRegistration'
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

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Services />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/about" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register/hospital" element={<HospitalRegistration />} />
      <Route path="/register/patient" element={<PatientRegistration />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<HospitalDashboard />} />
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
