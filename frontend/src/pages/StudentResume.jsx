import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { FileUp, FileText } from 'lucide-react';

export default function StudentResume() {
    const { user } = useAuth();
    const [file, setFile] = useState(null);
    const [currentResume, setCurrentResume] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchResume();
    }, []);

    const fetchResume = async () => {
        try {
            const res = await api.get(`/resumes/student/${user.id}`);
            setCurrentResume(res.data);
        } catch (err) {
            // No resume yet, ignore
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return alert("Please select a file first");

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            await api.post(`/resumes/upload/${user.id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Resume uploaded successfully!');
            fetchResume();
            setFile(null);
        } catch (err) {
            alert('Failed to upload resume');
        } finally {
            setUploading(false);
        }
    };

    const handleDownload = async () => {
        try {
            const res = await api.get(`/resumes/download/${user.id}`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', currentResume.fileName);
            document.body.appendChild(link);
            link.click();
        } catch (err) {
            alert('Failed to download resume');
        }
    };

    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                <div className="page-container">
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '2rem' }}>My Resume</h1>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="card">
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FileUp size={20} className="text-primary" /> Upload New Resume
                            </h2>
                            <form onSubmit={handleUpload}>
                                <div className="input-group">
                                    <input 
                                        type="file" 
                                        accept=".pdf,.doc,.docx"
                                        onChange={(e) => setFile(e.target.files[0])}
                                        className="input-field"
                                        style={{ padding: '2rem 1rem', border: '2px dashed var(--border-color)' }}
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary w-full" disabled={!file || uploading} style={{ marginTop: '1rem' }}>
                                    {uploading ? 'Uploading...' : 'Upload File'}
                                </button>
                            </form>
                        </div>

                        {currentResume && (
                            <div className="card text-center flex flex-col items-center justify-center">
                                <div style={{ background: 'var(--bg-color)', padding: '2rem', borderRadius: '50%', marginBottom: '1rem' }}>
                                    <FileText size={48} style={{ color: 'var(--primary-color)' }} />
                                </div>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem' }}>Current Resume</h3>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{currentResume.fileName}</p>
                                <button onClick={handleDownload} className="btn btn-outline" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>
                                    Download Resume
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
