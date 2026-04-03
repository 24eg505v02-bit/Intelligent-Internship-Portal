import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { Trash2 } from 'lucide-react';

export default function AdminInternships() {
    const [internships, setInternships] = useState([]);

    useEffect(() => {
        fetchInternships();
    }, []);

    const fetchInternships = async () => {
        try {
            const res = await api.get('/internships');
            setInternships(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to delete this listing system-wide?')) {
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
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '2rem' }}>Manage Internships</h1>
                    
                    <div className="card">
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Company</th>
                                        <th>Title</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {internships.map(job => (
                                        <tr key={job.id}>
                                            <td>#{job.id}</td>
                                            <td style={{ fontWeight: 500 }}>{job.company}</td>
                                            <td>{job.title}</td>
                                            <td>
                                                <button onClick={() => handleDelete(job.id)} className="btn" style={{ padding: '0.25rem', color: 'var(--danger-color)', background: 'transparent' }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {internships.length === 0 && (
                                        <tr>
                                            <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                                                No internships on the platform.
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
