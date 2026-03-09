import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Settings,
    FileText,
    Building2,
    Briefcase,
    Calendar,
    BadgeIndianRupee,
    FileCheck,
    Layers,
    PieChart,
    ChevronDown,
    X,
    Plus,
    List
} from 'lucide-react';
import './Sidebar.css';

import { useBranding } from '../../contexts/BrandingContext';

export default function Sidebar({ collapsed, toggleSidebar }) {
    const { branding } = useBranding();
    const [expandedMenu, setExpandedMenu] = useState(null);

    const toggleSubmenu = (label) => {
        if (expandedMenu === label) {
            setExpandedMenu(null);
        } else {
            setExpandedMenu(label);
        }
    };

    const menuItems = [
        // { label: 'Dashboard', icon: <Building2 size={20} />, path: '/dashboard' },
        { label: 'Department', icon: <Building2 size={20} />, path: '/departments' },
        {
            label: 'Employees',
            icon: <Users size={20} />,
            path: '/employees',
            // hasSubmenu: true,
            // submenu: [
            //     { label: 'Create Employee', icon: <Plus size={16} />, path: '/employees/create' },
            //     { label: 'List of Employees', icon: <List size={16} />, path: '/employees/list' }
            // ]
        },
        { label: 'Clients', icon: <Briefcase size={20} />, path: '/clients' },
        { label: 'Calendar', icon: <Calendar size={20} />, path: '/calendar' },
        { label: 'Job Cards', icon: <FileText size={20} />, path: '/job-cards' },
        { label: 'Accounts', icon: <BadgeIndianRupee size={20} />, path: '/accounts' },
        { label: 'Documents', icon: <FileCheck size={20} />, path: '/documents' },
        { label: 'Campaigns', icon: <Layers size={20} />, path: '/campaigns' },
        { label: 'Own Media', icon: <PieChart size={20} />, path: '/own-media' },
        { label: 'Settings', icon: <Settings size={20} />, path: '/settings' },
    ];

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : 'expanded'} `}>
            <div className={`sidebar-header ${collapsed ? 'centered' : ''} `}>
                {collapsed ? (
                    branding.logo ? (
                        <img src={branding.logo} alt="Logo" className="sidebar-logo-collapsed" style={{ width: '38px', height: '38px', objectFit: 'cover', borderRadius: '50%' }} />
                    ) : (
                        <h1 className="sidebar-brand collapsed">{branding.companyName.charAt(0)}</h1>
                    )
                ) : (
                    <div className="sidebar-brand-wrapper">
                        <NavLink to="/dashboard" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {branding.logo && <img src={branding.logo} alt="Logo" className="sidebar-logo" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '50%' }} />}
                            <h1 className="sidebar-brand" style={{ fontSize: '1.4rem' }}>{branding.companyName}</h1>
                        </NavLink>
                        <button className="mobile-close-btn" onClick={toggleSidebar}>
                            <X size={24} />
                        </button>
                    </div>
                )}
            </div>

            <nav className="sidebar-nav">
                <ul className="sidebar-list">
                    {menuItems.map((item) => (
                        <li key={item.label} className="sidebar-item">
                            {item.hasSubmenu ? (
                                <>
                                    <div
                                        className={`sidebar-link ${collapsed ? 'centered' : ''} `}
                                        onClick={() => !collapsed && toggleSubmenu(item.label)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="sidebar-link-content">
                                            {item.icon}
                                            {!collapsed && <span className="sidebar-label">{item.label}</span>}
                                        </div>
                                        {!collapsed && <ChevronDown size={16} className={`submenu-arrow ${expandedMenu === item.label ? 'open' : ''} `} />}
                                    </div>
                                    {!collapsed && expandedMenu === item.label && (
                                        <ul className="sidebar-submenu">
                                            {item.submenu.map((sub) => (
                                                <li key={sub.label}>
                                                    <NavLink
                                                        to={sub.path}
                                                        className={({ isActive }) => `sidebar-sublink ${isActive ? 'active' : ''} `}
                                                    >
                                                        {sub.icon}
                                                        <span>{sub.label}</span>
                                                    </NavLink>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </>
                            ) : (
                                <NavLink
                                    to={item.path || '#'}
                                    className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'centered' : ''} `}
                                >
                                    <div className="sidebar-link-content">
                                        {item.icon}
                                        {!collapsed && <span className="sidebar-label">{item.label}</span>}
                                    </div>
                                </NavLink>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
