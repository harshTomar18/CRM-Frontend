import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, Receipt } from 'lucide-react';
import './Accounts.css';

const dummyExpenses = [
    { id: 1, category: 'Software Licenses', amount: '$450.00', date: '2026-01-25', status: 'Pending' },
    { id: 2, category: 'Office Supplies', amount: '$125.50', date: '2026-01-24', status: 'Approved' },
    { id: 3, category: 'Travel', amount: '$1,200.00', date: '2026-01-20', status: 'Approved' },
    { id: 4, category: 'Utilities', amount: '$350.00', date: '2026-01-15', status: 'Rejected' },
];

export default function ExpensesUpdate() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Category', accessor: 'category' },
        { header: 'Amount', accessor: 'amount' },
        { header: 'Date', accessor: 'date' },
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
            header: 'Actions',
            render: () => (
                <button className="icon-btn edit">Update</button>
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
                <Card title="Expenses Update & Review">
                    <Table columns={columns} data={dummyExpenses} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
