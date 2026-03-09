import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import './Salary.css';

export default function CalculateSalary() {
    return (
        <DashboardLayout>
            <div className="subpage-container">
                <h2 className="subpage-title">Calculate Salary</h2>
                <div className="subpage-card">
                    <p className="subpage-text">Salary calculation interface will appear here.</p>
                </div>
            </div>
        </DashboardLayout>
    );
}
