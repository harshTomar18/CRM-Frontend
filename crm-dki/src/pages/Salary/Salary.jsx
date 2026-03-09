import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { UserCheck, CalendarOff, Clock, Calculator } from 'lucide-react';
import './Salary.css';

// Helper Component for Stats
const SalaryStats = ({ count, label }) => {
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

// Main Card Component for Salary
const SalaryCard = (props) => {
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
                <SalaryStats count={count} label={label} />
                <div className="dept-footer-icon-box">
                    <IconComponent size={16} color={color} />
                </div>
            </div>
        </div>
    );
};

export default function Salary() {
    const navigate = useNavigate();

    const salarySections = [
        {
            id: 1,
            name: 'Update Attendance',
            description: 'Manage daily employee attendance records',
            count: 'Today',
            label: 'Status',
            icon: UserCheck,
            color: '#10b981',
            path: '/salary/attendance'
        },
        {
            id: 2,
            name: 'Leaves & Half-Day',
            description: 'Track employee leaves and half-day requests',
            count: '4',
            label: 'Pending',
            icon: CalendarOff,
            color: '#f59e0b',
            path: '/salary/leaves'
        },
        {
            id: 3,
            name: 'Overtime (OT)',
            description: 'Record and manage overtime hours',
            count: '12h',
            label: 'Total OT',
            icon: Clock,
            color: '#6366f1',
            path: '/salary/ot'
        },
        {
            id: 4,
            name: 'Calculate Salary',
            description: 'Process and calculate monthly salaries',
            count: 'Feb',
            label: 'Payroll',
            icon: Calculator,
            color: '#06b6d4',
            path: '/salary/calculate'
        }
    ];

    return (
        <DashboardLayout>
            <div className="departments-container">
                <div className="departments-header">
                    <h2 className="departments-title">Salary & Payroll</h2>
                </div>

                <div className="departments-grid">
                    {salarySections.map((section) => (
                        <SalaryCard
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
