import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Auth/LoginPage';
import StudentDashboard from './pages/Dashboard/StudentDashboard';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import EventsPage from './pages/Events/EventsPage';
import AdminEvents from './pages/Admin/AdminEvents';
import AdminParticipants from './pages/Admin/AdminParticipants';
import AdminAttendance from './pages/Admin/AdminAttendance';
import AdminPoints from './pages/Admin/AdminPoints';
import AdminCertificates from './pages/Admin/AdminCertificates';
import CertificateVerification from './pages/Admin/CertificateVerification';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import AdminLayout from './components/Admin/AdminLayout';
import RegisterUser from './pages/Auth/RegisterPage';

function App() {
  return (
    <div className="min-h-screen w-screen overflow-x-hidden">
      <Router>
        <AuthProvider>
          <EventProvider>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path='/register' element={<RegisterUser /> } />

              {/* Student Routes */}
              <Route path="/student" element={<ProtectedRoute role="student" />}>
                <Route index element={<StudentDashboard />} />
                <Route path="events" element={<EventsPage />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<ProtectedRoute role="admin" />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="events" element={<AdminEvents />} />
                  <Route path="participants" element={<AdminParticipants />} />
                  <Route path="attendance" element={<AdminAttendance />} />
                  <Route path="points" element={<AdminPoints />} />
                  <Route path="certificates" element={<AdminCertificates />} />
                  <Route path="verify-certificate" element={<CertificateVerification />} />
                </Route>
              </Route>
            </Routes>
          </EventProvider>
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;