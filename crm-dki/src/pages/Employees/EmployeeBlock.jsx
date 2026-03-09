import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { Ban, CheckCircle, Search, ArrowLeft } from 'lucide-react';
import Input from '../../components/ui/Input';
import { toast } from 'react-toastify';

const initialUsers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@company.com', status: 'Active' },
    { id: 2, name: 'Bob Smith', email: 'bob@company.com', status: 'Blocked' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@company.com', status: 'Active' },
    { id: 4, name: 'Diana Prince', email: 'diana@company.com', status: 'Active' },
];

export default function EmployeeBlock() {
    const navigate = useNavigate();
    const [users, setUsers] = useState(initialUsers);

    const toggleStatus = (id, currentStatus) => {
        const newStatus = currentStatus === 'Active' ? 'Blocked' : 'Active';
        setUsers(users.map(u => u.id === id ? { ...u, status: newStatus } : u));
        toast.info(`User ${newStatus === 'Active' ? 'Unblocked' : 'Blocked'} successfully`);
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Email', accessor: 'email' },
        {
            header: 'Status',
            accessor: 'status',
            render: (row) => (
                <span className={`status-badge status-${row.status.toLowerCase()}`}>
                    {row.status}
                </span>
            )
        },
        {
            header: 'Action',
            render: (row) => (
                <button
                    className={`btn-sm ${row.status === 'Active' ? 'btn-danger' : 'btn-success'}`}
                    onClick={() => toggleStatus(row.id, row.status)}
                    style={{ minWidth: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
                >
                    {row.status === 'Active' ? <><Ban size={16} /> Block</> : <><CheckCircle size={16} /> Unblock</>}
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
                <Card title="Block / Unblock Users">
                    <div style={{ marginBottom: '1.5rem', maxWidth: '400px' }}>
                        <Input placeholder="Search user by name or email..." icon={<Search size={18} />} />
                    </div>
                    <Table columns={columns} data={users} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
