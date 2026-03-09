import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ArrowLeft } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
// import Button from '../../components/ui/Button'; 
import './Employees.css'; // Will create this for specific page styles if needed

export default function CreateEmployee() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        designation: '',
        department: '',
        joiningDate: '',
        address: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Employee Data:', formData);
        toast.success('Employee Created Successfully!');
        // Reset form or navigate away
    };

    const handleCancel = (e) => {
        e.preventDefault();
        toast.error('Creation Cancelled');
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
                <Card title="Create New Employee">
                    <form onSubmit={handleSubmit} className="employee-form">
                        <div className="form-grid">
                            <Input
                                label="First Name"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="John"
                                required
                            />
                            <Input
                                label="Last Name"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Doe"
                                required
                            />
                            <Input
                                type="email"
                                label="Email Address"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john.doe@company.com"
                                required
                            />
                            <Input
                                type="tel"
                                label="Phone Number"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+1 234 567 8900"
                            />
                            <Input
                                label="Designation"
                                name="designation"
                                value={formData.designation}
                                onChange={handleChange}
                                placeholder="Software Engineer"
                                required
                            />
                            <Input
                                label="Department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                placeholder="Engineering"
                            />
                            <Input
                                type="date"
                                label="Joining Date"
                                name="joiningDate"
                                value={formData.joiningDate}
                                onChange={handleChange}
                            />
                            <Input
                                label="Address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="123 Main St, City"
                            />
                        </div>
                        <div className="form-actions">
                            <button className="btn-cancel" onClick={handleCancel}>Cancel</button>
                            <button className="btn-submit">Create Employee</button>
                            {/* <Button type="button" variant="outline" className="btn-cancel">Cancel</Button>
                            <Button type="submit" variant="primary" className="btn-submit">Create Employee</Button> */}
                        </div>
                    </form>
                </Card>
            </div>
        </DashboardLayout>
    );
}
