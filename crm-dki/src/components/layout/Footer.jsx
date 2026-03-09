import React from 'react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-copyright">
                    © {new Date().getFullYear()} CRM DKI. All rights reserved.
                </div>
                <div className="footer-links">
                    <a href="#" className="footer-link">Privacy Policy</a>
                    <a href="#" className="footer-link">Terms of Service</a>
                    <a href="#" className="footer-link">Support</a>
                </div>
            </div>
        </footer>
    );
}
