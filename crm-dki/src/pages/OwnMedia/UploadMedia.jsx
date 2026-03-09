import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import './OwnMedia.css';

export default function UploadMedia() {
    return (
        <DashboardLayout>
            <div className="subpage-container">
                <h2 className="subpage-title">Upload Own Media</h2>
                <div className="subpage-card">
                    <p className="subpage-text">Media upload form will appear here.</p>
                </div>
            </div>
        </DashboardLayout>
    );
}
