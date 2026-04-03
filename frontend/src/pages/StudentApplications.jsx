import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function StudentApplications() {
    const { user } = useAuth();
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const res = await api.get(`/applications/student/${user.id}`);
                setApplications(res.data);
            } catch (err) {
                console.error("Failed to fetch applications");
            }
        };
        fetchApplications();
    }, [user.id]);

    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                <div className="page-container">
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '2rem' }}>My Applications</h1>

                    <div className="card">
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Company</th>
                                        <th>Role</th>
                                        <th>Location</th>
                                        <th>Applied On</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {applications.length > 0 ? applications.map(app => (
                                        <tr key={app.id}>
                                            <td style={{ fontWeight: 500 }}>{app.internship.company}</td>
                                            <td>{app.internship.title}</td>
                                            <td>{app.internship.location}</td>
                                            <td style={{ color: 'var(--text-muted)' }}>
                                                {new Date(app.appliedAt).toLocaleDateString()}
                                            </td>
                                            <td>
                                                <span className={`badge badge-${app.status.toLowerCase()}`}>
                                                    {app.status}
                                                </span>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                                                You haven't applied to any internships yet.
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
