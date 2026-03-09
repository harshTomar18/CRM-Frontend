import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './Accounts.css';

const dummyPayments = [
    { id: 1, desc: 'Client Payment - Acme', amount: '+$5,000', type: 'Income', date: '2026-01-27', status: 'Completed' },
    { id: 2, desc: 'Server Costs', amount: '-$450', type: 'Expense', date: '2026-01-26', status: 'Completed' },
    { id: 3, desc: 'Office Rent', amount: '-$2,000', type: 'Expense', date: '2026-01-01', status: 'Scheduled' },
];

export default function Payments() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Description', accessor: 'desc' },
        {
            header: 'Amount',
            accessor: 'amount',
            render: (row) => (
                <span style={{
                    color: row.type === 'Income' ? 'var(--success)' : 'var(--error)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                }}>
                    {row.type === 'Income' ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                    {row.amount}
                </span>
            )
        },
        { header: 'Type', accessor: 'type' },
        { header: 'Date', accessor: 'date' },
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
            <div className="accounts-container">
                <button
                    onClick={() => navigate(-1)}
                    className="btn-back"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <Card title="Payment Details">
                    <Table columns={columns} data={dummyPayments} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
