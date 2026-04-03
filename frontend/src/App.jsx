import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import RecruiterPost from './pages/RecruiterPost';
import RecruiterApplicants from './pages/RecruiterApplicants';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminInternships from './pages/AdminInternships';
import Internships from './pages/Internships';
import StudentApplications from './pages/StudentApplications';
import StudentResume from './pages/StudentResume';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/login" replace />;
    return children;
};

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route 
                path="/student/*" 
                element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                        <Routes>
                            <Route path="" element={<StudentDashboard />} />
                            <Route path="applications" element={<StudentApplications />} />
                            <Route path="resume" element={<StudentResume />} />
                        </Routes>
                    </ProtectedRoute>
                } 
            />
            
            <Route 
                path="/recruiter/*" 
                element={
                    <ProtectedRoute allowedRoles={['RECRUITER']}>
                        <Routes>
                            <Route path="" element={<RecruiterDashboard />} />
                            <Route path="post" element={<RecruiterPost />} />
                            <Route path="applicants" element={<RecruiterApplicants />} />
                        </Routes>
                    </ProtectedRoute>
                } 
            />

            <Route 
                path="/admin/*" 
                element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                        <Routes>
                            <Route path="" element={<AdminDashboard />} />
                            <Route path="users" element={<AdminUsers />} />
                            <Route path="internships" element={<AdminInternships />} />
                        </Routes>
                    </ProtectedRoute>
                } 
            />
            
            <Route 
                path="/internships" 
                element={
                    <ProtectedRoute>
                        <Internships />
                    </ProtectedRoute>
                } 
            />
        </Routes>
    );
}
