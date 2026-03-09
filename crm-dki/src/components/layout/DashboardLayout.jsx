import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import './DashboardLayout.css';

export default function DashboardLayout({ children }) {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
        if (typeof window !== 'undefined') {
            return window.innerWidth < 768; // Default to collapsed (hidden) on mobile
        }
        return false;
    });

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    return (
        <div className="dashboard-layout">
            {/* Mobile Backdrop */}
            <div
                className={`mobile-backdrop ${!isSidebarCollapsed ? 'visible' : ''}`}
                onClick={() => setIsSidebarCollapsed(true)}
            />

            <Sidebar
                collapsed={isSidebarCollapsed}
                toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />
            <div
                className={`main-content-wrapper ${isSidebarCollapsed ? 'collapsed' : 'expanded'}`}
            >
                <Header toggleSidebar={toggleSidebar} />
                <main className="main-content">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
}
