import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { UserCog, Pencil, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const dummyEmployees = [
    { id: 1, name: 'Alice Johnson', designation: 'Frontend Dev', department: 'Engineering' },
    { id: 2, name: 'Bob Smith', designation: 'Backend Dev', department: 'Engineering' },
    { id: 3, name: 'Charlie Brown', designation: 'Designer', department: 'Design' },
];

export default function EmployeeEdit() {
    const navigate = useNavigate();

    const handleEdit = (id) => {
        // In a real app, this would navigate to something like /employees/edit/:id
        navigate('/employees/create'); // Reusing create form for demo, or a specific edit route
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Designation', accessor: 'designation' },
        { header: 'Department', accessor: 'department' },
        {
            header: 'Actions',
            render: (row) => (
                <button
                    className="icon-btn edit"
                    onClick={() => handleEdit(row.id)}
                    title="Edit User"
                >
                    <Pencil size={18} />
                </button>
            )
        }
    ];

    return (
        <DashboardLayout>
            <div className="page-container">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-back"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <Card title="Edit & Update User Details">
                    <div className="info-banner" style={{ background: '#f0f9ff', borderLeft: '4px solid #0ea5e9', padding: '1rem', marginBottom: '1.5rem', borderRadius: '4px' }}>
                        <p style={{ margin: 0, color: '#0369a1' }}>Select an employee from the list below to update their details.</p>
                    </div>
                    <Table columns={columns} data={dummyEmployees} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
