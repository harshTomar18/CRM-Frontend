import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { TrendingUp, Receipt, FileText, FolderOpen, CreditCard, Wallet, AlertCircle, PieChart } from 'lucide-react';
import '../Departments/Departments.css'; // Reusing existing card styles

// Helper Component for Stats
const AccountStats = ({ count, label }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)', lineHeight: '1.2' }}>
                {count}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
                {label}
            </span>
        </div>
    );
};

// Main Card Component for Accounts
const AccountCard = (props) => {
    const { name, description, count, label, icon, color, onClick } = props;
    const IconComponent = icon;

    const iconWrapperStyle = {
        color: color,
        backgroundColor: `${color}15`
    };

    const badgeStyle = {
        color: color,
        borderColor: `${color}30`,
        backgroundColor: `${color}10`
    };

    return (
        <div
            className="dept-card"
            style={{ '--dept-color': color, cursor: 'pointer' }}
            onClick={onClick}
        >
            <div className="dept-header-row">
                <div className="dept-icon-wrapper" style={iconWrapperStyle}>
                    <IconComponent size={24} strokeWidth={2} />
                </div>
                <div className="dept-badge" style={badgeStyle}>
                    View
                </div>
            </div>

            <div className="dept-content-body">
                <h3 className="dept-name" style={{ fontSize: '1.1rem' }}>{name}</h3>
                <p className="dept-desc">{description}</p>
            </div>

            <div className="dept-footer">
                <AccountStats count={count} label={label} />
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    border: `3px solid ${color}20`,
                    borderTopColor: color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <IconComponent size={16} color={color} />
                </div>
            </div>
        </div>
    );
};

export default function Accounts() {
    const navigate = useNavigate();

    const accountSections = [
        {
            id: 1,
            name: 'Marketing Profit Update',
            description: 'Track marketing ROI and campaign profits',
            count: '+12%',
            label: 'Growth',
            icon: TrendingUp,
            color: '#10b981',
            path: '/accounts/marketing'
        },
        {
            id: 2,
            name: 'Expenses Updating',
            description: 'Manage and categorize company expenses',
            count: 'Pending',
            label: 'Review Needed',
            icon: Receipt,
            color: '#f59e0b',
            path: '/accounts/expenses'
        },
        {
            id: 3,
            name: 'Invoice Update',
            description: 'Create and track client invoices',
            count: '5',
            label: 'Open Invoices',
            icon: FileText,
            color: '#6366f1',
            path: '/accounts/invoices'
        },
        {
            id: 4,
            name: 'Company Document',
            description: 'Financial reports and legal documents',
            count: '24',
            label: 'Files',
            icon: FolderOpen,
            color: '#06b6d4',
            path: '/accounts/documents'
        },
        {
            id: 5,
            name: 'Payment Details',
            description: 'Incoming and outgoing transaction history',
            count: 'Today',
            label: 'Last Updated',
            icon: CreditCard,
            color: '#8b5cf6',
            path: '/accounts/payments'
        },
        {
            id: 6,
            name: 'Client Payment Details',
            description: 'Specific payment records per client',
            count: '$45k',
            label: 'Received',
            icon: Wallet,
            color: '#ec4899',
            path: '/accounts/client-payments'
        },
        {
            id: 7,
            name: 'Company Out Standing',
            description: 'Outstanding debts and liabilities',
            count: '$2.1k',
            label: 'Total Due',
            icon: AlertCircle,
            color: '#ef4444',
            path: '/accounts/outstanding'
        },
        {
            id: 8,
            name: 'Profit & Loss',
            description: 'Comprehensive financial statement',
            count: 'Q1',
            label: 'Current Period',
            icon: PieChart,
            color: '#14b8a6',
            path: '/accounts/profit-loss'
        }
    ];

    return (
        <DashboardLayout>
            <div className="departments-container">
                <div className="departments-header">
                    <h2 className="departments-title">Accounts</h2>
                </div>

                <div className="departments-grid">
                    {accountSections.map((section) => (
                        <AccountCard
                            key={section.id}
                            {...section}
                            onClick={() => navigate(section.path)}
                        />
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
