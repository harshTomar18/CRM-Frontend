import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import { ArrowLeft, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './Accounts.css';

const dummyMarketing = [
    { id: 1, campaign: 'Social Media Q1', spend: '$5,000', revenue: '$12,500', roi: '+150%', status: 'Active' },
    { id: 2, campaign: 'Email Outreach', spend: '$1,200', revenue: '$4,800', roi: '+300%', status: 'Completed' },
    { id: 3, campaign: 'PPC Google Ads', spend: '$8,000', revenue: '$10,000', roi: '+25%', status: 'Active' },
    { id: 4, campaign: 'Local Events', spend: '$3,500', revenue: '$2,000', roi: '-42%', status: 'Paused' },
];

export default function MarketingProfit() {
    const navigate = useNavigate();

    const columns = [
        { header: 'Campaign Name', accessor: 'campaign' },
        { header: 'Total Spend', accessor: 'spend' },
        { header: 'Revenue Generated', accessor: 'revenue' },
        {
            header: 'ROI',
            accessor: 'roi',
            render: (row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: row.roi.startsWith('+') ? 'var(--success)' : 'var(--error)', fontWeight: '600' }}>
                    {row.roi.startsWith('+') ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    {row.roi}
                </div>
            )
        },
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
                <div className="acc-summary-cards">
                    <div className="acc-summary-card">
                        <div className="acc-icon-wrapper" style={{ background: '#10b98120', color: '#10b981' }}>
                            <ArrowUpRight size={24} />
                        </div>
                        <div>
                            <div className="acc-stat-count">+12.5%</div>
                            <div className="acc-stat-label">Total Growth</div>
                        </div>
                    </div>
                </div>
                <Card title="Marketing Profit Analysis">
                    <Table columns={columns} data={dummyMarketing} />
                </Card>
            </div>
        </DashboardLayout>
    );
}
