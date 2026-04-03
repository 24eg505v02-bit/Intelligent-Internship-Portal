import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('STUDENT');
    const [error, setError] = useState('');
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        let backendRole = role;
        if (role === 'Student looking for internships') backendRole = 'STUDENT';
        if (role === 'Recruiter posting internships') backendRole = 'RECRUITER';
        try {
            const res = await api.post('/auth/register', { name, email, password, role: backendRole });
            login(res.data);
            if (res.data.role === 'ADMIN') navigate('/admin');
            else if (res.data.role === 'RECRUITER') navigate('/recruiter');
            else navigate('/student');
        } catch (err) {
            console.error('Registration error:', err);
            setError(typeof err.response?.data === 'string' ? err.response.data : (err.response?.data?.message || 'Registration failed'));
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Create an Account</h2>
                {error && <div style={{ color: 'var(--danger-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <input 
                            type="text" 
                            className="input-field" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input 
                            type="email" 
                            className="input-field" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            placeholder="john@example.com"
                        />
                    </div>
                    
                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input 
                            type="password" 
                            className="input-field" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="input-group" style={{ marginBottom: '2rem' }}>
                        <label className="input-label">I am a...</label>
                        <select 
                            className="input-field" 
                            value={role} 
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="STUDENT">Student looking for internships</option>
                            <option value="RECRUITER">Recruiter posting internships</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary w-full">Sign Up</button>
                    
                    <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)' }}>Login here</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
