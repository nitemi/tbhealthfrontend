# TBHealth Pay - Frontend API Integration Documentation

## Overview
This document outlines all backend API endpoints integrated into the TBHealth Pay frontend application.

## Base URL
```
http://tbhealthpaye-001-site1.ktempurl.com/api
```

## Authentication
All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer {token}
```

---

## 1. Authentication & Identity (`/api/auth`)

### POST /auth/signUp
**Description:** Hospital registration  
**Request Body:**
```json
{
  "email": "hospital@example.com",
  "password": "SecurePassword123!",
  "hospitalName": "Crystal Specialist Hospital",
  "phoneNumber": "08012345678",
  "address": "123 Medical Way, Lagos",
  "role": "hospital"
}
```

### POST /auth/login
**Description:** User login (returns JWT token and user role)  
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "role": "hospital",
    "hospitalName": "Crystal Specialist Hospital"
  }
}
```

### GET /auth/me
**Description:** Get current user profile and hospital details  
**Auth Required:** Yes

### POST /auth/logout
**Description:** Invalidate current session  
**Auth Required:** Yes

### POST /auth/confirm-email
**Description:** One-time email verification  
**Request Body:**
```json
{
  "token": "verification_token",
  "email": "user@example.com"
}
```

### POST /auth/forgot-password
**Description:** Request password reset email  
**Request Body:**
```json
{
  "email": "user@example.com"
}
```

### POST /auth/reset-password
**Description:** Reset password with token  
**Request Body:**
```json
{
  "token": "reset_token",
  "email": "user@example.com",
  "password": "NewPassword123!"
}
```

### POST /settings/change-password
**Description:** Change password for authenticated user  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword123!"
}
```

---

## 2. Dashboard (`/api/dashboard`)

### GET /dashboard/stats
**Description:** Get dashboard statistics  
**Auth Required:** Yes  
**Response:**
```json
{
  "totalCollections": 15200000.00,
  "totalPatients": 1500,
  "pendingPayments": 1200000.00,
  "failedDebits": 10000.00
}
```

### GET /dashboard/activity
**Description:** Get recent activity feed (last 10 actions)  
**Auth Required:** Yes  
**Response:**
```json
[
  {
    "type": "payment",
    "description": "Payment received from John Doe",
    "amount": 125000.00,
    "status": "success",
    "date": "2026-01-23T14:20:00Z"
  }
]
```

### GET /reports/revenue
**Description:** Get revenue report with date filters  
**Auth Required:** Yes  
**Query Params:** `from` (YYYY-MM-DD), `to` (YYYY-MM-DD)

---

## 3. Patient Management (`/api/patients`)

### GET /patients
**Description:** Get all patients  
**Auth Required:** Yes

### POST /patients
**Description:** Create new patient  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "08099887766",
  "dateOfBirth": "1990-05-15",
  "gender": "Male",
  "address": "45 Bridge St, Lagos"
}
```

### GET /patients/{id}
**Description:** Get single patient by ID  
**Auth Required:** Yes

### PUT /patients/{id}
**Description:** Update patient details  
**Auth Required:** Yes

### DELETE /patients/{id}
**Description:** Delete patient (soft delete)  
**Auth Required:** Yes

### GET /patients/{id}/history
**Description:** Get patient payment history  
**Auth Required:** Yes

---

## 4. Payments & Invoicing (`/api/payments`)

### POST /payments/single
**Description:** Create one-time payment invoice  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "patientId": "P-10023",
  "description": "General Consultation",
  "amount": 45000.00,
  "dueDate": "2026-02-15",
  "biller_code": "TBHEALTH_01",
  "meta": {
    "source": "hospital_dashboard",
    "platform": "tbhealthpay"
  }
}
```
**Response:**
```json
{
  "invoiceId": "INV-26-001",
  "virtual_account_number": "1234567890",
  "bank_name": "Wema Bank",
  "ussd_code": "*945*123#",
  "amount": 45000.00
}
```

### POST /payments/invoice/instalment
**Description:** Create installment payment plan  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "patientId": "P-10023",
  "description": "Surgery Package",
  "totalAmount": 500000.00,
  "downPayment": 150000.00,
  "numberOfPayments": 4,
  "repeatFrequency": "Monthly",
  "firstPaymentDate": "2026-02-01",
  "biller_code": "TBHEALTH_01"
}
```

### POST /payments/invoice/subscription
**Description:** Create recurring subscription  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "patientId": "P-10023",
  "description": "Monthly Chronic Care",
  "recurringAmount": 20000.00,
  "billingCycle": "Monthly",
  "startDate": "2026-02-01",
  "biller_code": "TBHEALTH_01"
}
```
**Response:**
```json
{
  "subscriptionId": "SUB-123",
  "contractCode": "CONTRACT-456"
}
```

### POST /payments/collect
**Description:** Manual direct debit collection  
**Auth Required:** Yes

### GET /payments
**Description:** Get all payments  
**Auth Required:** Yes

### GET /payments/{id}
**Description:** Get payment by ID  
**Auth Required:** Yes

### GET /payments/mandates
**Description:** Get customer mandates  
**Auth Required:** Yes  
**Query Params:** `customer_ref` (patient ID)

### POST /payments/reminder/{invoiceId}
**Description:** Send payment reminder  
**Auth Required:** Yes

### POST /payments/lookup
**Description:** Account verification/lookup  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "account_number": "1234567890",
  "bank_code": "044"
}
```

### POST /payments/banks
**Description:** Get list of supported banks  
**Auth Required:** Yes

---

## 5. Merchant Setup (`/api/merchant`)

### POST /merchant/create
**Description:** Submit merchant KYC  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "businessName": "Crystal Specialist Hospital Ltd",
  "rcNumber": "RC-123456",
  "taxId": "TIN-987654",
  "settlementAccount": "1234567890",
  "bankCode": "044",
  "address": "123 Medical Way, Lagos"
}
```

### GET /merchant/status
**Description:** Get merchant verification status  
**Auth Required:** Yes  
**Response:**
```json
{
  "status": "Verified",
  "businessName": "Crystal Specialist Hospital Ltd"
}
```

### GET /merchant/rules
**Description:** Get merchant billing rules  
**Auth Required:** Yes

### PUT /merchant/rules
**Description:** Update merchant billing rules  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "installmentEligibility": "All Patients",
  "minInstallmentAmount": 50000.00,
  "maxInstallments": 6,
  "vatRate": 7.5,
  "currency": "NGN"
}
```

---

## 6. Super Admin (`/api/superadmin`)

### GET /superadmin/summary
**Description:** Get global platform summary  
**Auth Required:** Yes (Super Admin only)

### GET /superadmin/hospitals
**Description:** Get all hospitals  
**Auth Required:** Yes (Super Admin only)

### PUT /superadmin/hospitals/{id}/status
**Description:** Update hospital status  
**Auth Required:** Yes (Super Admin only)  
**Request Body:**
```json
{
  "status": "Verified",
  "adminNote": "All documents verified"
}
```

### GET /superadmin/transactions
**Description:** Get global transactions  
**Auth Required:** Yes (Super Admin only)

### GET /superadmin/rules
**Description:** Get platform rules  
**Auth Required:** Yes (Super Admin only)

### PUT /superadmin/rules
**Description:** Update platform rules  
**Auth Required:** Yes (Super Admin only)

### GET /superadmin/revenue
**Description:** Get revenue analytics  
**Auth Required:** Yes (Super Admin only)

### GET /superadmin/logs
**Description:** Get system logs  
**Auth Required:** Yes (Super Admin only)

---

## 7. User & Role Management (`/api/users`, `/api/roles`)

### GET /users
**Description:** Get all staff  
**Auth Required:** Yes

### POST /users
**Description:** Create staff user  
**Auth Required:** Yes  
**Request Body:**
```json
{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane@hospital.com",
  "roleId": "ROLE_ACCOUNTANT",
  "password": "TempPassword123!"
}
```

### GET /roles
**Description:** Get all roles  
**Auth Required:** Yes

### POST /roles
**Description:** Create new role  
**Auth Required:** Yes

### POST /roles/assign
**Description:** Assign role to user  
**Auth Required:** Yes

---

## Data Format Standards

### Amounts
All monetary values must be decimal format:
```json
{
  "amount": 50000.00
}
```

### Dates
All dates must be in ISO 8601 format:
```json
{
  "date": "2026-01-23",
  "datetime": "2026-01-23T14:20:00Z"
}
```

### Standard Response Format
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { }
}
```

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

---

## Frontend Services

All endpoints are accessible through the following service files:

- `authService.js` - Authentication endpoints
- `dashboardService.js` - Dashboard and reports
- `patientService.js` - Patient management
- `paymentService.js` - Payments and invoicing
- `merchantService.js` - Merchant setup
- `superAdminService.js` - Super admin functions
- `userService.js` - User and role management

---

## UI Components for PaywithAccount Metadata

### VirtualAccountDisplay
Displays virtual account details for one-time payments:
- Account number
- Bank name
- USSD code
- Amount

### SubscriptionMetadata
Shows subscription details:
- Subscription ID
- Contract code
- Frequency
- Next payment date

### InstallmentMetadata
Displays installment plan information:
- Down payment
- Total amount
- Number of payments
- Repeat frequency
- Progress tracking

---

## Routes

### Public Routes
- `/` - Home
- `/login` - Login
- `/register` - Registration
- `/forgot-password` - Forgot password
- `/reset-password` - Reset password
- `/confirm-email` - Email confirmation

### Protected Routes (Hospital)
- `/dashboard` - Main dashboard
- `/dashboard/patients` - Patient list
- `/dashboard/patients/:id/mandates` - Patient mandates
- `/dashboard/invoices` - Invoice list
- `/dashboard/send-invoice` - Create invoice
- `/dashboard/merchant-setup` - Merchant KYC

### Protected Routes (Super Admin)
- `/super-admin` - Admin dashboard
- `/super-admin/hospitals` - Hospital directory
- `/super-admin/transactions` - Global transactions
- `/super-admin/rules` - Platform rules
- `/super-admin/revenue` - Revenue analytics
- `/super-admin/logs` - System logs
