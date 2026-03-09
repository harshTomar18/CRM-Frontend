import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft } from 'lucide-react';
import './Accounts.css';

const dummyClientPayments = [
    { id: 1, client: 'Acme Corp', lastPayment: '$5,000', date: '2026-01-25', overdue: '$0', status: 'Good Standing' },
    { id: 2, client: 'Globex Inc', lastPayment: '$2,500', date: '2025-12-15', overdue: '$1,200', status: 'Overdue' },
    { id: 3, client: 'Soylent Corp', lastPayment: '$8,000', date: '2026-01-10', overdue: '$0', status: 'Good Standing' },
];

export default function ClientPayments() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Client Name', accessor: 'client' },
        { header: 'Last Payment Amount', accessor: 'lastPayment' },
        { header: 'Payment Date', accessor: 'date' },
        {
            header: 'Overdue Balance',
            accessor: 'overdue',
            render: (row) => <span style={{ color: row.overdue !== '$0' ? 'var(--error)' : 'inherit', fontWeight: row.overdue !== '$0' ? 600 : 400 }}>{row.overdue}</span>
        },
        {
            header: 'Status',
            accessor: 'status',
            render: (row) => (
                <span style={{ fontWeight: 500, color: row.status === 'Overdue' ? 'var(--error)' : 'var(--success)' }}>
                    {row.status}
                </span>
            )
        }
    ];

    return (
        <DashboardLayout>
            <div className="accounts-container">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-back"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <Card title="Client Payment Records">
                    <Table columns={columns} data={dummyClientPayments} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
