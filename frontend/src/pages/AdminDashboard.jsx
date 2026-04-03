import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';

export default function AdminDashboard() {
    const [internships, setInternships] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/internships');
                setInternships(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                <div className="page-container">
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '2rem' }}>Admin Dashboard</h1>
                    
                    <div className="card">
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>All Platform Internships</h2>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Company</th>
                                        <th>Title</th>
                                        <th>Location</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {internships.map(job => (
                                        <tr key={job.id}>
                                            <td>#{job.id}</td>
                                            <td style={{ fontWeight: 500 }}>{job.company}</td>
                                            <td>{job.title}</td>
                                            <td>{job.location}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
