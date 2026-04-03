import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trash2 } from 'lucide-react';
export default function RecruiterDashboard() {
    const { user } = useAuth();
    const [internships, setInternships] = useState([]);

    useEffect(() => {
        fetchInternships();
    }, [user.id]);

    const fetchInternships = async () => {
        try {
            const res = await api.get(`/internships/recruiter/${user.id}`);
            setInternships(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to delete this listing?')) {
            try {
                await api.delete(`/internships/${id}`);
                fetchInternships();
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                <div className="page-container">
                    <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Recruiter Dashboard</h1>
                        <Link to="/recruiter/post" className="btn btn-primary" style={{ textDecoration: 'none' }}>+ Post Internship</Link>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-6" style={{ marginBottom: '2rem' }}>
                        <div className="card text-center items-center justify-center">
                            <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Active Postings</h3>
                            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>{internships.length}</p>
                        </div>
                    </div>

                    <div className="card">
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Your Postings</h2>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Location</th>
                                        <th>Salary</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {internships.length > 0 ? internships.map(job => (
                                        <tr key={job.id}>
                                            <td style={{ fontWeight: 500 }}>{job.title}</td>
                                            <td>{job.location}</td>
                                            <td>{job.salary}</td>
                                            <td>
                                                <button onClick={() => handleDelete(job.id)} className="btn" style={{ padding: '0.25rem', color: 'var(--danger-color)', background: 'transparent' }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                                                You haven't posted any internships yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
