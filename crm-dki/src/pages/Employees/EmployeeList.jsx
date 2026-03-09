import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import './Employees.css';

// Dummy Data
const dummyEmployees = [
    { id: 1, name: 'Alice Johnson', email: 'alice@company.com', role: 'Frontend Dev', department: 'Engineering', status: 'Active', },
    { id: 2, name: 'Bob Smith', email: 'bob@company.com', role: 'Backend Dev', department: 'Engineering', status: 'Active' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@company.com', role: 'Designer', department: 'Design', status: 'On Leave' },
    { id: 4, name: 'Diana Prince', email: 'diana@company.com', role: 'Manager', department: 'Product', status: 'Active' },
    { id: 5, name: 'Evan Wright', email: 'evan@company.com', role: 'QA Engineer', department: 'Engineering', status: 'Inactive' },
    { id: 6, name: 'Fiona Green', email: 'fiona@company.com', role: 'HR Specialist', department: 'HR', status: 'Active' },
    { id: 7, name: 'George White', email: 'george@company.com', role: 'Sales Rep', department: 'Sales', status: 'Active' },
];

export default function EmployeeList() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Email', accessor: 'email' },
        { header: 'Role', accessor: 'role' },
        { header: 'Department', accessor: 'department' },
        {
            header: 'Status',
            accessor: 'status',
            render: (row) => (
                <span className={`status-badge status-${row.status.toLowerCase().replace(' ', '-')}`}>
                    {row.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: () => (
                <div className="action-buttons">
                    <button className="icon-btn edit">Edit</button>
                    <button className="icon-btn delete">Delete</button>
                </div>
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
                <Card title="Employee List">
                    <Table columns={columns} data={dummyEmployees} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
