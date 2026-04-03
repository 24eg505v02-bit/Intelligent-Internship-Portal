import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function RecruiterApplicants() {
    const { user } = useAuth();
    const [internships, setInternships] = useState([]);
    const [selectedInternship, setSelectedInternship] = useState(null);
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetchInternships();
    }, [user.id]);

    const fetchInternships = async () => {
        try {
            const res = await api.get(`/internships/recruiter/${user.id}`);
            setInternships(res.data);
            if (res.data.length > 0) {
                setSelectedInternship(res.data[0].id);
                fetchApplications(res.data[0].id);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const fetchApplications = async (internshipId) => {
        try {
            const res = await api.get(`/applications/internship/${internshipId}`);
            setApplications(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSelectInternship = (e) => {
        const id = parseInt(e.target.value);
        setSelectedInternship(id);
        fetchApplications(id);
    };

    const handleUpdateStatus = async (appId, status) => {
        try {
            await api.put(`/applications/${appId}/status?status=${status}`);
            fetchApplications(selectedInternship); // Refresh list
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleDownloadResume = async (studentId, studentName) => {
        try {
            const res = await api.get(`/resumes/download/${studentId}`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${studentName.replace(' ', '_')}_Resume.pdf`);
            document.body.appendChild(link);
            link.click();
        } catch (err) {
            alert('Student has not uploaded a resume yet.');
        }
    };

    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                <div className="page-container">
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '2rem' }}>Review Applicants</h1>

                    {internships.length > 0 ? (
                        <div style={{ marginBottom: '2rem' }}>
                            <label className="input-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Select Internship Posting</label>
                            <select 
                                className="input-field" 
                                style={{ maxWidth: '400px' }}
                                value={selectedInternship || ''} 
                                onChange={handleSelectInternship}
                            >
                                {internships.map(job => (
                                    <option key={job.id} value={job.id}>{job.title} - {job.location}</option>
                                ))}
                            </select>
                        </div>
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>You need to post an internship first to receive applications.</p>
                    )}

                    {selectedInternship && (
                        <div className="card">
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Applicants ({applications.length})</h2>
                            <div className="table-container">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Applicant Name</th>
                                            <th>Email</th>
                                            <th>Applied On</th>
                                            <th>Status</th>
                                            <th>Resume</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applications.length > 0 ? applications.map(app => (
                                            <tr key={app.id}>
                                                <td style={{ fontWeight: 500 }}>{app.student.name}</td>
                                                <td style={{ color: 'var(--text-muted)' }}>{app.student.email}</td>
                                                <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                                                <td>
                                                    <span className={`badge badge-${app.status.toLowerCase()}`}>
                                                        {app.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button onClick={() => handleDownloadResume(app.student.id, app.student.name)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                                                        Download
                                                    </button>
                                                </td>
                                                <td>
                                                    <div className="flex gap-2">
                                                        <button 
                                                            disabled={app.status === 'ACCEPTED'}
                                                            onClick={() => handleUpdateStatus(app.id, 'ACCEPTED')} 
                                                            className="btn" 
                                                            style={{ padding: '0.25rem 0.5rem', background: 'var(--success-color)', color: 'white', fontSize: '0.75rem' }}>
                                                            Accept
                                                        </button>
                                                        <button 
                                                            disabled={app.status === 'REJECTED'}
                                                            onClick={() => handleUpdateStatus(app.id, 'REJECTED')} 
                                                            className="btn" 
                                                            style={{ padding: '0.25rem 0.5rem', background: 'var(--danger-color)', color: 'white', fontSize: '0.75rem' }}>
                                                            Reject
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                                                    No applicants yet for this posting.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
