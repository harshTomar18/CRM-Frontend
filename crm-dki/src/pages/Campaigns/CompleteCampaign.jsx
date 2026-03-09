import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import './Campaigns.css';

export default function CompleteCampaign() {
    return (
        <DashboardLayout>
            <div className="subpage-container">
                <h2 className="subpage-title">Complete Campaigns</h2>
                <div className="subpage-card">
                    <p className="subpage-text">List of completed campaigns will appear here.</p>
                </div>
            </div>
        </DashboardLayout>
    );
}
