import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './lib/auth/authProvider.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import RoleRoute from './routes/RoleRoute.jsx'
import AuthLayout from './components/layout/AuthLayout.jsx'
import PatientLayout from './components/layout/PatientLayout.jsx'
import DoctorLayout from './components/layout/DoctorLayout.jsx'
import AdminLayout from './components/layout/AdminLayout.jsx'
import HospitalLayout from './components/layout/HospitalLayout.jsx'

// Auth Pages
import Login from './features/auth/Login.jsx'
import RegisterPatient from './features/auth/RegisterPatient.jsx'
import RegisterDoctor from './features/auth/RegisterDoctor.jsx'
import RegisterHospital from './features/auth/RegisterHospital.jsx'
import VerifyLicense from './features/auth/VerifyLicense.jsx'
import MfaSetup from './features/auth/MfaSetup.jsx'
import MfaVerify from './features/auth/MfaVerify.jsx'
import ForgotPassword from './features/auth/ForgotPassword.jsx'
import ResetPassword from './features/auth/ResetPassword.jsx'

// Public Pages
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Pricing from './pages/Pricing.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'
import ForPatients from './pages/ForPatients.jsx'
import ForDoctors from './pages/ForDoctors.jsx'
import ForAdministrators from './pages/ForAdministrators.jsx'

// Patient Features
import PatientDashboard from './features/patient/dashboard/PatientDashboard.jsx'
import BookAppointment from './features/patient/appointments/BookAppointment.jsx'
import AppointmentList from './features/patient/appointments/AppointmentList.jsx'
import RecommendationPanel from './features/patient/appointments/RecommendationPanel.jsx'
import QueueStatus from './features/patient/appointments/QueueStatus.jsx'
import MedicalTimeline from './features/patient/records/MedicalTimeline.jsx'
import RecordViewer from './features/patient/records/RecordViewer.jsx'
import UploadDocuments from './features/patient/records/UploadDocuments.jsx'
import PrescriptionList from './features/patient/prescriptions/PrescriptionList.jsx'
import PrescriptionDetail from './features/patient/prescriptions/PrescriptionDetail.jsx'
import HealthMetrics from './features/patient/metrics/HealthMetrics.jsx'
import NotificationCenter from './features/patient/notifications/NotificationCenter.jsx'
import AssistantChat from './features/patient/assistant/AssistantChat.jsx'
import AppointmentIndex from './features/patient/appointments/AppointmentIndex.jsx'

// Doctor Features
import DoctorDashboard from './features/doctor/dashboard/DoctorDashboard.jsx'
import AvailabilityManager from './features/doctor/schedule/AvailabilityManager.jsx'
import SlotEditor from './features/doctor/schedule/SlotEditor.jsx'
import PatientSearch from './features/doctor/patients/PatientSearch.jsx'
import PatientSummary from './features/doctor/patients/PatientSummary.jsx'
import CreatePrescription from './features/doctor/prescriptions/CreatePrescription.jsx'
import PrescriptionDashboard from './features/doctor/prescriptions/PrescriptionDashboard.jsx'
import DrugAutocomplete from './features/doctor/prescriptions/DrugAutocomplete.jsx'
import QrDisplay from './features/doctor/prescriptions/QrDisplay.jsx'
import DoctorAnalytics from './features/doctor/analytics/DoctorAnalytics.jsx'
import Messages from './features/doctor/communications/Messages.jsx'

// Hospital Features
import HospitalDashboard from './features/hospital/dashboard/HospitalDashboard.jsx'
import AppointmentOverview from './features/hospital/appointments/AppointmentOverview.jsx'
import DoctorManagement from './features/hospital/doctors/DoctorManagement.jsx'
import PatientRecords from './features/hospital/records/PatientRecords.jsx'
import SystemAdministration from './features/hospital/admin/SystemAdministration.jsx'

// Admin Features
import AuditLogs from './features/admin/AuditLogs.jsx'
import UserAdmin from './features/admin/UserAdmin.jsx'
import SystemMetrics from './features/admin/SystemMetrics.jsx'

// Telemedicine
import VideoRoom from './features/telemedicine/VideoRoom.jsx'
import DeviceSetup from './features/telemedicine/DeviceSetup.jsx'
import CallControls from './features/telemedicine/CallControls.jsx'

import './App.css'

function App() {
  return (
    <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          {/* Solution Pages */}
          <Route path="/for/patients" element={<ForPatients />} />
          <Route path="/for/doctors" element={<ForDoctors />} />
          <Route path="/for/administrators" element={<ForAdministrators />} />

    

          {/* Protected Patient Routes */}
          <Route path="/patient" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['patient']}>
                <PatientLayout />
              </RoleRoute>
            </ProtectedRoute>
          }>
            <Route index element={<PatientDashboard />} />
            <Route path="appointments" element={<AppointmentIndex />} />
            <Route path="appointments/index" element={<AppointmentIndex />} />
            <Route path="appointments/book" element={<BookAppointment />} />
            <Route path="appointments/list" element={<AppointmentList />} />
            <Route path="appointments/recommendations" element={<RecommendationPanel />} />
            <Route path="appointments/queue" element={<QueueStatus />} />
            <Route path="records" element={<MedicalTimeline />} />
            <Route path="records/view/:id" element={<RecordViewer />} />
            <Route path="records/upload" element={<UploadDocuments />} />
            <Route path="prescriptions" element={<PrescriptionList />} />
            <Route path="prescriptions/:id" element={<PrescriptionDetail />} />
            <Route path="metrics" element={<HealthMetrics />} />
            <Route path="notifications" element={<NotificationCenter />} />
            <Route path="assistant" element={<AssistantChat />} />
          </Route>

          {/* Doctor */}
          <Route path="/doctor" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['doctor']}>
                <DoctorLayout />
              </RoleRoute>
            </ProtectedRoute>
          }>
            <Route index element={<DoctorDashboard />} />
            <Route path="schedule" element={<AvailabilityManager />} />
            <Route path="schedule/slots" element={<SlotEditor />} />
            <Route path="patients" element={<PatientSearch />} />
            <Route path="patients/:id" element={<PatientSummary />} />
            <Route path="prescriptions" element={<PrescriptionDashboard />} />
            <Route path="prescriptions/create/:patientId?" element={<CreatePrescription />} />
            <Route path="prescriptions/drugs" element={<DrugAutocomplete />} />
            <Route path="prescriptions/qr/:id" element={<QrDisplay />} />
            <Route path="analytics" element={<DoctorAnalytics />} />
            <Route path="messages" element={<Messages />} />
          </Route>

          {/* Hospital */}
          <Route path="/hospital" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['hospital']}>
                <HospitalLayout />
              </RoleRoute>
            </ProtectedRoute>
          }>
            <Route index element={<HospitalDashboard />} />
            <Route path="doctors" element={<DoctorManagement />} />
            <Route path="records" element={<PatientRecords />} />
            <Route path="appointments" element={<AppointmentOverview />} />
            <Route path="admin" element={<SystemAdministration />} />
          </Route>

          {/* Admin */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin']}>
                <AdminLayout />
              </RoleRoute>
            </ProtectedRoute>
          }>
            <Route path="audit" element={<AuditLogs />} />
            <Route path="users" element={<UserAdmin />} />
            <Route path="metrics" element={<SystemMetrics />} />
          </Route>

          {/* Telemedicine */}
          <Route path="/telemedicine" element={<ProtectedRoute />}>
            <Route path="room/:roomId" element={<VideoRoom />} />
            <Route path="setup" element={<DeviceSetup />} />
            <Route path="controls" element={<CallControls />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
    </AuthProvider>
  )
}

export default App
