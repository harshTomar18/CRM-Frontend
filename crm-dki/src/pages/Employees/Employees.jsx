import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { User, FileText, Key, UserPlus, Lock, Ban, UserCog } from 'lucide-react';
import '../Departments/Departments.css';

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
    const { name, description, members, icon, color, onClick } = props;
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
        <div
            className="dept-card"
            style={{ '--dept-color': color, cursor: 'pointer' }}
            onClick={onClick}
        >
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
    const navigate = useNavigate();

    // Data for all departments
    const departments = [
        {
            id: 1,
            name: 'Employ Details',
            description: 'View and manage employee personal information',
            members: 12,
            icon: User,
            color: '#f59e0b',
            path: '/employees/list'
        },
        {
            id: 2,
            name: 'Employ Document',
            description: 'Upload and verify employee documents',
            members: 24,
            icon: FileText,
            color: '#10b981',
            path: '/employees/documents'
        },
        {
            id: 3,
            name: 'Login Details',
            description: 'Manage employee login credentials and access',
            members: 8,
            icon: Key,
            color: '#6366f1',
            path: '/employees/login-details'
        },
        {
            id: 4,
            name: 'Add Employ',
            description: 'Onboard new employees to the system',
            members: 6,
            icon: UserPlus,
            color: '#8b5cf6',
            path: '/employees/create'
        },
        {
            id: 5,
            name: 'User Password Change',
            description: 'Reset or update employee passwords',
            members: 4,
            icon: Lock,
            color: '#ef4444',
            path: '/employees/change-password'
        },
        {
            id: 6,
            name: 'User Block /Unblock',
            description: 'Restrict or restore employee access',
            members: 15,
            icon: Ban,
            color: '#06b6d4',
            path: '/employees/block'
        },
        {
            id: 7,
            name: 'Edit & Update user',
            description: 'Modify existing employee records',
            members: 5,
            icon: UserCog,
            color: '#ec4899',
            path: '/employees/edit'
        },
    ];

    return (
        <DashboardLayout>
            <div className="departments-container">
                <div className="departments-header">
                    <h2 className="departments-title">Employees</h2>
                </div>

                <div className="departments-grid">
                    {departments.map((dept) => (
                        <DepartmentCard
                            key={dept.id}
                            {...dept}
                            onClick={() => navigate(dept.path)}
                        />
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}

