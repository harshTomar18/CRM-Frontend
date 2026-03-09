import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';

import './Documents.css';

export default function OtherDocument() {
    return (
        <DashboardLayout>
            <div className="subpage-container">
                <h2 className="subpage-title">Other Documents</h2>
                <div className="subpage-card">
                    <p className="subpage-text">Other Document list will appear here.</p>
                </div>
            </div>
        </DashboardLayout>
    );
}
