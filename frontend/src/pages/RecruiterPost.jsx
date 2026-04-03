import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function RecruiterPost() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        salary: '',
        description: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/internships', { ...formData, recruiterId: user.id });
            alert('Internship posted successfully!');
            navigate('/recruiter');
        } catch (err) {
            alert('Failed to post internship');
        }
    };

    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                <div className="page-container">
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '2rem' }}>Post New Internship</h1>
                    
                    <div className="card" style={{ maxWidth: '800px' }}>
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="input-group">
                                    <label className="input-label">Job Title</label>
                                    <input type="text" className="input-field" required 
                                        value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} 
                                        placeholder="e.g. Software Engineering Intern" />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Company Name</label>
                                    <input type="text" className="input-field" required 
                                        value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} 
                                        placeholder="e.g. Acme Corp" />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Location</label>
                                    <input type="text" className="input-field" required 
                                        value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} 
                                        placeholder="e.g. San Francisco, CA (or Remote)" />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Salary/Stipend</label>
                                    <input type="text" className="input-field" required 
                                        value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} 
                                        placeholder="e.g. $40/hr" />
                                </div>
                            </div>
                            
                            <div className="input-group" style={{ marginTop: '1rem' }}>
                                <label className="input-label">Job Description</label>
                                <textarea className="input-field" required rows="6" 
                                    style={{ resize: 'vertical' }}
                                    value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} 
                                    placeholder="Describe the responsibilities, requirements, and benefits..." />
                            </div>

                            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                                <button type="submit" className="btn btn-primary">Publish Post</button>
                                <button type="button" onClick={() => navigate('/recruiter')} className="btn btn-outline">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
