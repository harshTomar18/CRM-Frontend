import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import './Salary.css';

export default function Overtime() {
    return (
        <DashboardLayout>
            <div className="subpage-container">
                <h2 className="subpage-title">Overtime (OT)</h2>
                <div className="subpage-card">
                    <p className="subpage-text">Overtime tracking interface will appear here.</p>
                </div>
            </div>
        </DashboardLayout>
    );
}
