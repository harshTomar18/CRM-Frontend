import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { Key, Shield, ArrowLeft } from 'lucide-react';

const dummyLogins = [
    { id: 1, employee: 'Alice Johnson', username: 'alice.j', lastLogin: '2026-01-27 09:30 AM', role: 'Admin', status: 'Active' },
    { id: 2, employee: 'Bob Smith', username: 'bob.s', lastLogin: '2026-01-26 05:45 PM', role: 'User', status: 'Active' },
    { id: 3, employee: 'Charlie Brown', username: 'charlie.b', lastLogin: '2026-01-20 10:15 AM', role: 'Editor', status: 'Locked' },
];

export default function LoginDetails() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Employee', accessor: 'employee' },
        { header: 'Username', accessor: 'username' },
        { header: 'Role', accessor: 'role' },
        { header: 'Last Login', accessor: 'lastLogin' },
        {
            header: 'Status',
            accessor: 'status',
            render: (row) => (
                <span className={`status-badge status-${row.status.toLowerCase()}`}>
                    {row.status}
                </span>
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
                <Card title="Login Details">
                    <div style={{ marginBottom: '1rem', color: '#64748b' }}>
                        <p>Overview of employee login activities and account statuses.</p>
                    </div>
                    <Table columns={columns} data={dummyLogins} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
