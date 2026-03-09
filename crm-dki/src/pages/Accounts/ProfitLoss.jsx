import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft } from 'lucide-react';
import './Accounts.css';

const dummyPnL = [
    { id: 1, item: 'Sales Revenue', q1: '$45,000', q2: '$52,000', ytd: '$97,000', type: 'Income' },
    { id: 2, item: 'Cost of Goods Sold', q1: '$12,000', q2: '$15,000', ytd: '$27,000', type: 'Expense' },
    { id: 3, item: 'Operating Expenses', q1: '$8,000', q2: '$9,500', ytd: '$17,500', type: 'Expense' },
    { id: 4, item: 'Net Profit', q1: '$25,000', q2: '$27,500', ytd: '$52,500', type: 'Total' },
];

export default function ProfitLoss() {
    const navigate = useNavigate();

    const columns = [
        {
            header: 'Line Item',
            accessor: 'item',
            render: (row) => <span style={{ fontWeight: row.type === 'Total' ? 700 : 400 }}>{row.item}</span>
        },
        { header: 'Q1 2026', accessor: 'q1' },
        { header: 'Q2 2026', accessor: 'q2' },
        {
            header: 'YTD Total',
            accessor: 'ytd',
            render: (row) => <span style={{ fontWeight: 600, color: row.type === 'Total' ? 'var(--success)' : 'inherit' }}>{row.ytd}</span>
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
                <div className="acc-summary-cards">
                    <div className="acc-summary-card" style={{ borderLeft: '4px solid var(--success)' }}>
                        <div>
                            <div className="acc-stat-count" style={{ color: 'var(--success)' }}>$52,500</div>
                            <div className="acc-stat-label">Net Profit YTD</div>
                        </div>
                    </div>
                </div>
                <Card title="Profit & Loss Statement">
                    <Table columns={columns} data={dummyPnL} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
