import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import './Campaigns.css';

export default function CampaignStatus() {
    return (
        <DashboardLayout>
            <div className="subpage-container">
                <h2 className="subpage-title">Campaign Status</h2>
                <div className="subpage-card">
                    <p className="subpage-text">Detailed status of campaigns will appear here.</p>
                </div>
            </div>
        </DashboardLayout>
    );
}
