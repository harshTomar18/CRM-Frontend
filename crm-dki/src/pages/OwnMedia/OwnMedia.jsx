import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { UploadCloud, Calendar, Settings } from 'lucide-react';
import './OwnMedia.css';

// Helper Component for Stats
const OwnMediaStats = ({ count, label }) => {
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

// Main Card Component for Own Media
const OwnMediaCard = (props) => {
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
                <OwnMediaStats count={count} label={label} />
                <div className="dept-footer-icon-box">
                    <IconComponent size={16} color={color} />
                </div>
            </div>
        </div>
    );
};

export default function OwnMedia() {
    const navigate = useNavigate();

    const ownMediaSections = [
        {
            id: 1,
            name: 'Upload Own Media',
            description: 'Upload new media files and assets',
            count: 'New',
            label: 'Action',
            icon: UploadCloud,
            color: '#8b5cf6',
            path: '/own-media/upload'
        },
        {
            id: 2,
            name: 'Update Booking Details',
            description: 'Manage and update media booking information',
            count: 'Active',
            label: 'Bookings',
            icon: Calendar,
            color: '#ec4899',
            path: '/own-media/update-booking'
        },
        {
            id: 3,
            name: 'Add & Remove Media',
            description: 'Manage media library and remove outdated content',
            count: 'Manage',
            label: 'Library',
            icon: Settings,
            color: '#f59e0b',
            path: '/own-media/manage'
        }
    ];

    return (
        <DashboardLayout>
            <div className="departments-container">
                <div className="departments-header">
                    <h2 className="departments-title">Own Media</h2>
                </div>

                <div className="departments-grid">
                    {ownMediaSections.map((section) => (
                        <OwnMediaCard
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
