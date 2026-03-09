import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { FileText, FolderOpen } from 'lucide-react';
import './Documents.css'; // Import specific styles

// Helper Component for Stats
const DocumentStats = ({ count, label }) => {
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

// Main Card Component for Documents
const DocumentCard = (props) => {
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
                <DocumentStats count={count} label={label} />
                <div className="dept-footer-icon-box">
                    <IconComponent size={16} color={color} />
                </div>
            </div>
        </div>
    );
};

export default function Documents() {
    const navigate = useNavigate();

    const documentSections = [
        {
            id: 1,
            name: 'Company Document',
            description: 'Access official company documentation and policies',
            count: '12',
            label: 'Files',
            icon: FolderOpen,
            color: '#06b6d4',
            path: '/documents/company'
        },
        {
            id: 2,
            name: 'Other Document',
            description: 'Miscellaneous documents and resources',
            count: '8',
            label: 'Files',
            icon: FileText,
            color: '#8b5cf6',
            path: '/documents/other'
        }
    ];

    return (
        <DashboardLayout>
            <div className="departments-container">
                <div className="departments-header">
                    <h2 className="departments-title">Documents</h2>
                </div>

                <div className="departments-grid">
                    {documentSections.map((section) => (
                        <DocumentCard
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
