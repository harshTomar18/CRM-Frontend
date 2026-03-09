import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';

import './Documents.css';

export default function CompanyDocument() {
    return (
        <DashboardLayout>
            <div className="subpage-container">
                <h2 className="subpage-title">Company Documents</h2>
                <div className="subpage-card">
                    <p className="subpage-text">Company Document list will appear here.</p>
                </div>
            </div>
        </DashboardLayout>
    );
}
