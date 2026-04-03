import { Link, useLocation } from 'react-router-dom';
import { Briefcase, LayoutDashboard, Users, FileText, Upload } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const location = useLocation();
    const { user } = useAuth();
    
    // Define links based on role
    const links = [];
    
    if (user?.role === 'STUDENT') {
        links.push(
            { to: '/student', icon: LayoutDashboard, label: 'Dashboard' },
            { to: '/internships', icon: Briefcase, label: 'Find Internships' },
            { to: '/student/applications', icon: FileText, label: 'My Applications' },
            { to: '/student/resume', icon: Upload, label: 'Resume' }
        );
    } else if (user?.role === 'RECRUITER') {
        links.push(
            { to: '/recruiter', icon: LayoutDashboard, label: 'Dashboard' },
            { to: '/recruiter/post', icon: Briefcase, label: 'Post Internship' },
            { to: '/recruiter/applicants', icon: Users, label: 'View Applicants' }
        );
    } else if (user?.role === 'ADMIN') {
        links.push(
            { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
            { to: '/admin/users', icon: Users, label: 'Manage Users' },
            { to: '/admin/internships', icon: Briefcase, label: 'Manage Internships' }
        );
    }

    return (
        <aside className="sidebar">
            <div style={{ padding: '2rem 0' }}>
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.to;
                    
                    return (
                        <Link 
                            key={link.to} 
                            to={link.to} 
                            className={`sidebar-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={20} />
                            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{link.label}</span>
                        </Link>
                    );
                })}
            </div>
        </aside>
    );
}
