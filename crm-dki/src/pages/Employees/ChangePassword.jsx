import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import { Lock, Save, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';

export default function ChangePassword() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.newPassword !== formData.confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }
        toast.success("Password updated successfully!");
        setFormData({ username: '', newPassword: '', confirmPassword: '' });
    };

    return (
        <DashboardLayout>
            <div className="page-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="btn-back"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <Card title="Change User Password">
                    <form onSubmit={handleSubmit}>
                        <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                            <Input
                                label="Username / Employee ID"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Enter username"
                                required
                            />
                            <Input
                                type="password"
                                label="New Password"
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleChange}
                                placeholder="Min 8 characters"
                                required
                            />
                            <Input
                                type="password"
                                label="Confirm Password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Re-enter password"
                                required
                            />
                        </div>
                        <div className="form-actions" style={{ marginTop: '2rem' }}>
                            <button className="btn-submit" style={{ width: '100%', justifyContent: 'center' }}>
                                <Save size={18} style={{ marginRight: '8px' }} /> Update Password
                            </button>
                        </div>
                    </form>
                </Card>
            </div>
        </DashboardLayout>
    );
}
