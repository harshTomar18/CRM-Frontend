import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Users, UserCog, UserPlus, Star } from 'lucide-react';
import '../Departments/Departments.css'; // Reusing existing card styles

// Helper Component for Client Stats
const ClientStats = ({ count, label }) => {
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

// Main Card Component for Clients
const ClientCard = (props) => {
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
                <h3 className="dept-name">{name}</h3>
                <p className="dept-desc">{description}</p>
            </div>

            <div className="dept-footer">
                <ClientStats count={count} label={label} />
                {/* Visual indicator (optional simple progress ring or just icon) */}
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

export default function Clients() {
    const navigate = useNavigate();

    const clientSections = [
        {
            id: 1,
            name: 'Client Details',
            description: 'View comprehensive client profiles and history',
            count: 154,
            label: 'Total Clients',
            icon: Users,
            color: '#f59e0b',
            path: '/clients/details'
        },
        {
            id: 2,
            name: 'Details Update & Edit',
            description: 'Modify client information and records',
            count: 12,
            label: 'Updates Today',
            icon: UserCog,
            color: '#10b981',
            path: '/clients/edit'
        },
        {
            id: 3,
            name: 'Client Add & Remove',
            description: 'Onboard new clients or offboard existing ones',
            count: 8,
            label: 'New Month This',
            icon: UserPlus,
            color: '#6366f1',
            path: '/clients/manage'
        },
        {
            id: 4,
            name: 'Client Rating',
            description: 'View client feedback and satisfaction scores',
            count: '4.8/5',
            label: 'Average Score',
            icon: Star,
            color: '#8b5cf6',
            path: '/clients/feedback'
        }
    ];

    return (
        <DashboardLayout>
            <div className="departments-container">
                <div className="departments-header">
                    <h2 className="departments-title">Clients</h2>
                </div>

                <div className="departments-grid">
                    {clientSections.map((section) => (
                        <ClientCard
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
