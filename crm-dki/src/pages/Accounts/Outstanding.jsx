import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import './Accounts.css';

const dummyOutstanding = [
    { id: 1, entity: 'Globex Inc', type: 'Client Invoice', amount: '$1,200', aged: '45 Days', priority: 'High' },
    { id: 2, entity: 'Vendor - AWS', type: 'Bill', amount: '$450', aged: '3 Days', priority: 'Low' },
    { id: 3, entity: 'Contractor - Dev', type: 'Bill', amount: '$500', aged: '15 Days', priority: 'Medium' },
];

export default function Outstanding() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Entity', accessor: 'entity' },
        { header: 'Type', accessor: 'type' },
        { header: 'Amount', accessor: 'amount' },
        { header: 'Age', accessor: 'aged' },
        {
            header: 'Priority',
            accessor: 'priority',
            render: (row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {row.priority === 'High' && <AlertTriangle size={16} color="var(--error)" />}
                    <span className={`status-badge status-${row.priority === 'High' ? 'inactive' : row.priority === 'Medium' ? 'on-leave' : 'active'}`}>
                        {row.priority}
                    </span>
                </div>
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
                <Card title="Outstanding Balances">
                    <Table columns={columns} data={dummyOutstanding} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
