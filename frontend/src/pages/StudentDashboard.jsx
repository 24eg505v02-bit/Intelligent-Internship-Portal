import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, DollarSign, Building } from 'lucide-react';

export default function StudentDashboard() {
    const { user } = useAuth();
    const [internships, setInternships] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchInternships();
    }, []);

    const fetchInternships = async (query = '') => {
        try {
            const endpoint = query ? `/internships/search?keyword=${query}` : '/internships';
            const res = await api.get(endpoint);
            setInternships(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchInternships(search);
    };

    const handleApply = async (internshipId) => {
        try {
            await api.post('/applications', { studentId: user.id, internshipId });
            alert('Successfully applied!');
        } catch (err) {
            alert('Failed to apply. Maybe you already applied?');
        }
    };

    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                <div className="page-container">
                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem' }}>Available Internships</h1>
                        <form onSubmit={handleSearch} className="flex gap-2 w-full" style={{ maxWidth: '600px' }}>
                            <div className="flex-1 relative">
                                <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input 
                                    type="text" 
                                    className="input-field" 
                                    style={{ paddingLeft: '3rem' }} 
                                    placeholder="Search by title or location..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ padding: '0 1.5rem' }}>Search</button>
                        </form>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {internships.map(job => (
                            <div key={job.id} className="card flex flex-col justify-between">
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.25rem' }}>{job.title}</h3>
                                    <div className="flex items-center gap-1 text-muted" style={{ fontSize: '0.875rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                                        <Building size={16} />
                                        <span style={{ fontWeight: 500 }}>{job.company}</span>
                                    </div>
                                    
                                    <div className="flex gap-4" style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                        <div className="flex items-center gap-1"><MapPin size={16} /> {job.location}</div>
                                        <div className="flex items-center gap-1"><DollarSign size={16} /> {job.salary}</div>
                                    </div>
                                    <p style={{ color: 'var(--text-main)', fontSize: '0.875rem', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {job.description}
                                    </p>
                                </div>
                                {user?.role === 'STUDENT' && (
                                    <button onClick={() => handleApply(job.id)} className="btn btn-outline w-full" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>
                                        Apply Now
                                    </button>
                                )}
                            </div>
                        ))}
                        {internships.length === 0 && (
                            <p style={{ color: 'var(--text-muted)' }}>No internships found matching your criteria.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
