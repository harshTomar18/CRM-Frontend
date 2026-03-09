import React, { useState, useRef, useEffect } from 'react';
import { Menu, Globe, MessageCircle, ChevronDown, Building2, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import './Header.css';

// Simple Flag Component (SVG placeholder or emoji)
const FlagUK = () => (
    <svg width="20" height="15" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="flag-icon">
        <path d="M0 0H60V30H0V0Z" fill="#012169" />
        <path d="M0 0L60 30M60 0L0 30" stroke="white" strokeWidth="6" />
        <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0V30M0 15H60" stroke="white" strokeWidth="10" />
        <path d="M30 0V30M0 15H60" stroke="#C8102E" strokeWidth="6" />
    </svg>
);

export default function Header({ toggleSidebar }) {
    const tabs = ['Overview', 'Users', 'Invoices', 'Clients'];


    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleLogout = () => {
        // Clear auth data (adjust based on actual auth implementation)
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <header className="header">
            <div className="header-top">
                {/* Left Side: Menu + Go To Website */}
                <div className="header-left">
                    <button onClick={toggleSidebar} className="menu-button">
                        <Menu size={20} />
                    </button>
                    {/* <a href="#" className="nav-link-icon">
                        <Globe size={18} />
                        <span>Go To Website</span>
                    </a> */}
                </div>

                {/* Right Side: Actions + Profile */}
                <div className="header-right">
                    {/* Chat */}
                    {/* <button className="nav-link-icon">
                        <MessageCircle size={18} />
                        <span>Chat With Us</span>
                    </button> */}

                    {/* App Selector */}
                    {/* <div className="header-dropdown">
                        <div className="dropdown-trigger">
                            <div className="icon-box-sm">
                                <Building2 size={16} />
                            </div>
                            <span className="dropdown-label">HealthEase</span>
                            <ChevronDown size={14} className="dropdown-arrow" />
                        </div>
                    </div> */}

                    {/* Profile */}
                    <div className="header-dropdown" ref={dropdownRef}>
                        <button className="dropdown-trigger" onClick={toggleDropdown}>
                            <img
                                src="https://ui-avatars.com/api/?name=Mr+Patient&background=0D8ABC&color=fff&rounded=true"
                                alt="Profile"
                                className="avatar-sm"
                            />
                            <span className="dropdown-label">Mr Patient</span>
                            <ChevronDown size={14} className="dropdown-arrow" />
                        </button>

                        {isDropdownOpen && (
                            <div className="dropdown-menu">
                                <button className="dropdown-item" onClick={handleLogout}>
                                    <LogOut size={16} />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>


            </div>
        </header>
    );
}
