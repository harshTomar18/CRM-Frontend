import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PlayCircle, CheckCircle, BarChart2 } from 'lucide-react';
import './Campaigns.css';

// Helper Component for Stats
const CampaignStats = ({ count, label }) => {
    return (
        <div className="stats-container">
            <span className="stats-count">
                {count}
            </span>
            <span className="stats-label">
                {label}
            </span>
        </div>
    );
};

// Main Card Component for Campaigns
const CampaignCard = (props) => {
    const { name, description, count, label, icon, color, onClick } = props;
    const IconComponent = icon;

    return (
        <div
            className="dept-card"
            style={{ '--dept-color': color, cursor: 'pointer' }}
            onClick={onClick}
        >
            <div className="dept-header-row">
                <div className="dept-icon-wrapper">
                    <IconComponent size={24} strokeWidth={2} />
                </div>
                <div className="dept-badge">
                    View
                </div>
            </div>

            <div className="dept-content-body">
                <h3 className="dept-name" style={{ fontSize: '1.1rem' }}>{name}</h3>
                <p className="dept-desc">{description}</p>
            </div>

            <div className="dept-footer">
                <CampaignStats count={count} label={label} />
                <div className="dept-footer-icon-box">
                    <IconComponent size={16} color={color} />
                </div>
            </div>
        </div>
    );
};

export default function Campaigns() {
    const navigate = useNavigate();

    const campaignSections = [
        {
            id: 1,
            name: 'Running Campaign',
            description: 'Monitor active campaigns and real-time performance',
            count: '5',
            label: 'Active',
            icon: PlayCircle,
            color: '#10b981',
            path: '/campaigns/running'
        },
        {
            id: 2,
            name: 'Complete Campaign',
            description: 'Archive of past campaigns and results',
            count: '24',
            label: 'Completed',
            icon: CheckCircle,
            color: '#6366f1',
            path: '/campaigns/complete'
        },
        {
            id: 3,
            name: 'Campaign Status',
            description: 'Overall status and health check of all campaigns',
            count: 'Good',
            label: 'Health',
            icon: BarChart2,
            color: '#f59e0b',
            path: '/campaigns/status'
        }
    ];

    return (
        <DashboardLayout>
            <div className="departments-container">
                <div className="departments-header">
                    <h2 className="departments-title">Campaigns</h2>
                </div>

                <div className="departments-grid">
                    {campaignSections.map((section) => (
                        <CampaignCard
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
