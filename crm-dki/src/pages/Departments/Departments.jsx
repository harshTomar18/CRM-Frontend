import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Users, Settings, PenTool, Megaphone, BadgeDollarSign, ShieldCheck, Globe } from 'lucide-react';
import './Departments.css';

// 1. Helper Component for the "Avatar Stack"
// This makes the main card code cleaner/easier to read
const MemberStack = ({ totalMembers }) => {
    // We want to show 3 dummy avatars
    const previewAvatars = [1, 2, 3];

    return (
        <div className="members-stack">
            {previewAvatars.map((num, index) => (
                <div key={index} className="member-avatar" style={{ zIndex: 3 - index }}>
                    {/* Using a dummy avatar service */}
                    <img
                        src={`https://i.pravatar.cc/150?img=${totalMembers + num}`}
                        alt="Member"
                    />
                </div>
            ))}

            {/* Badge showing how many more members there are */}
            <div className="member-count-badge">
                +{totalMembers - 3}
            </div>
        </div>
    );
};

// 2. Main Card Component
const DepartmentCard = (props) => {
    // Unpack the data from props
    const { name, description, members, icon, color } = props;
    const IconComponent = icon;

    // styles for transparency (hex code + opacity value)
    const iconWrapperStyle = {
        color: color,
        backgroundColor: `${color}15` // 15 is hex for ~8% opacity
    };

    const badgeStyle = {
        color: color,
        borderColor: `${color}30`,
        backgroundColor: `${color}10`
    };

    return (
        <div className="dept-card" style={{ '--dept-color': color }}>
            {/* Top Row: Icon and Status Badge */}
            <div className="dept-header-row">
                <div className="dept-icon-wrapper" style={iconWrapperStyle}>
                    <IconComponent size={24} strokeWidth={2} />
                </div>
                <div className="dept-badge" style={badgeStyle}>
                    Active
                </div>
            </div>

            {/* Middle Row: Title and Description */}
            <div className="dept-content-body">
                <h3 className="dept-name">{name}</h3>
                <p className="dept-desc">{description}</p>
            </div>

            {/* Bottom Row: Avatars and Total Count */}
            <div className="dept-footer">
                <MemberStack totalMembers={members} />
                <span className="members-label">{members} Members</span>
            </div>
        </div>
    );
};

export default function Departments() {
    // Data for all departments
    const departments = [
        {
            id: 1,
            name: 'Marketing',
            description: 'Manages brand awareness and campaigns',
            members: 12,
            icon: Megaphone,
            color: '#f59e0b'
        },
        {
            id: 2,
            name: 'Operation',
            description: 'Optimizes daily business processes',
            members: 24,
            icon: Settings,
            color: '#10b981'
        },
        {
            id: 3,
            name: 'Designing',
            description: 'Creates visual assets and UI/UX',
            members: 8,
            icon: PenTool,
            color: '#6366f1'
        },
        {
            id: 4,
            name: 'Account',
            description: 'Handles finances and transactions',
            members: 6,
            icon: BadgeDollarSign,
            color: '#8b5cf6'
        },
        {
            id: 5,
            name: 'Admin',
            description: 'Oversees office administration',
            members: 4,
            icon: ShieldCheck,
            color: '#ef4444'
        },
        {
            id: 6,
            name: 'Out-Operation',
            description: 'Manages logistical field operations',
            members: 15,
            icon: Globe,
            color: '#06b6d4'
        },
        {
            id: 7,
            name: 'H.R',
            description: 'Recruitment and employee relations',
            members: 5,
            icon: Users,
            color: '#ec4899'
        },
    ];

    return (
        <DashboardLayout>
            <div className="departments-container">
                <div className="departments-header">
                    <h2 className="departments-title">Departments</h2>
                </div>

                <div className="departments-grid">
                    {departments.map((dept) => (
                        <DepartmentCard
                            key={dept.id}
                            {...dept}
                        />
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}

