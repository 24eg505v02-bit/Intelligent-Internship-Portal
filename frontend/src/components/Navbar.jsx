import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div style={{ fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--primary-color)' }}>
                Intelligent Internship Portal
            </div>
            
            {user && (
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-muted">
                        <User size={18} />
                        <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{user.name}</span>
                        <span className="badge badge-accepted">{user.role}</span>
                    </div>
                    <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.35rem 0.75rem' }}>
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            )}
        </nav>
    );
}
