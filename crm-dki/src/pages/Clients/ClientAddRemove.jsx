import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import { ArrowLeft, UserPlus } from 'lucide-react';
import '../Employees/Employees.css';

export default function ClientAddRemove() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        clientName: '',
        contact: '',
        email: '',
        industry: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Client Data:', formData);
        toast.success('Client Added Successfully!');
        // Reset or navigate
        setFormData({ clientName: '', contact: '', email: '', industry: '' });
    };

    return (
        <DashboardLayout>
            <div className="page-container">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-back"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <Card title="Add New Client">
                    <form onSubmit={handleSubmit} className="employee-form">
                        <div className="form-grid">
                            <Input
                                label="Client Name"
                                name="clientName"
                                value={formData.clientName}
                                onChange={handleChange}
                                placeholder="Company Ltd"
                                required
                            />
                            <Input
                                label="Primary Contact"
                                name="contact"
                                value={formData.contact}
                                onChange={handleChange}
                                placeholder="John Doe"
                                required
                            />
                            <Input
                                type="email"
                                label="Email Address"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="contact@company.com"
                                required
                            />
                            <Input
                                label="Industry"
                                name="industry"
                                value={formData.industry}
                                onChange={handleChange}
                                placeholder="Technology"
                            />
                        </div>
                        <div className="form-actions">
                            <button className="btn-submit" type="submit">
                                <UserPlus size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} /> Add Client
                            </button>
                        </div>
                    </form>
                </Card>
            </div>
        </DashboardLayout>
    );
}
