
import { useBranding } from '../../contexts/BrandingContext';

import React, { useEffect, useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { themeService } from '../../api/themeService';
import DashboardLayout from '../../components/layout/DashboardLayout'; // Assuming standard layout wrapper
import { Check, Palette } from 'lucide-react';
import './Settings.css';

export default function Settings() {
    const { currentTheme, updateTheme } = useTheme();
    const { branding, updateBranding } = useBranding();
    const [activeSection, setActiveSection] = useState('themes');
    const [themes, setThemes] = useState([]);

    // Local state for pending changes
    const [pendingSettings, setPendingSettings] = useState({
        logo: branding.logo,
        companyName: branding.companyName
    });

    useEffect(() => {
        const availableThemes = themeService.getAvailableThemes();
        setThemes(availableThemes);
    }, []);

    // Sync pending state when branding context changes (e.g. initial load)
    useEffect(() => {
        setPendingSettings({
            logo: branding.logo,
            companyName: branding.companyName
        });
    }, [branding]);

    const handleThemeSelect = async (themeId) => {
        if (currentTheme?.id === themeId) return;
        await updateTheme(themeId);
    };

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPendingSettings(prev => ({ ...prev, logo: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveSettings = () => {
        updateBranding(pendingSettings);
        // Optional: Add toast notification here
        alert("Branding settings saved successfully!");
    };

    return (
        <DashboardLayout>
            <div className="settings-container">
                <div className="settings-header-box">
                    <h2 className="settings-main-title">Settings</h2>
                    <div className="settings-tabs">
                        <button
                            className={`settings-tab ${activeSection === 'themes' ? 'active' : ''}`}
                            onClick={() => setActiveSection('themes')}
                        >
                            <Palette size={18} />
                            <span>Appearance</span>
                        </button>
                        <button
                            className={`settings-tab ${activeSection === 'branding' ? 'active' : ''}`}
                            onClick={() => setActiveSection('branding')}
                        >
                            <Check size={18} /> {/* Using Check as placeholder, could be Building icon */}
                            <span>Branding</span>
                        </button>
                    </div>
                </div>

                {activeSection === 'themes' && (
                    <div className="settings-section slide-in">
                        <div className="section-header">
                            <h2 className="settings-title">Theme Selection</h2>
                            <p className="section-subtitle">Choose a color scheme that fits your brand.</p>
                        </div>

                        <div className="theme-grid">
                            {themes.map((theme) => (
                                <div
                                    key={theme.id}
                                    className={`theme-card ${currentTheme?.id === theme.id ? 'active' : ''}`}
                                    onClick={() => handleThemeSelect(theme.id)}
                                >
                                    <div className="theme-preview" style={{
                                        background: theme.id === 'midnight' ? '#0f172a' : '#f8fafc'
                                    }}>
                                        <div style={{
                                            width: '60%',
                                            height: '40%',
                                            background: theme.id === 'ocean' ? '#0ea5e9' :
                                                theme.id === 'sunset' ? '#f97316' :
                                                    theme.id === 'midnight' ? '#818cf8' :
                                                        theme.id === 'stormy' ? '#6A89A7' : '#4f46e5',
                                            borderRadius: '8px',
                                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                        }} />
                                        {currentTheme?.id === theme.id && (
                                            <div className="check-icon">
                                                <Check size={16} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="theme-info">
                                        <h3>{theme.name}</h3>
                                        <p>{theme.id === 'default' ? 'Vivid & Glassy' : 'Custom Theme'}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeSection === 'branding' && (
                    <div className="settings-section slide-in">
                        <div className="section-header">
                            <h2 className="settings-title">Company Branding</h2>
                            <p className="section-subtitle">Customize how your company appears in the dashboard.</p>
                        </div>

                        <div className="branding-container center-aligned">
                            <div className="logo-upload-section">
                                <div className="logo-preview-large">
                                    {pendingSettings.logo ? (
                                        <img src={pendingSettings.logo} alt="Company Logo" className="logo-preview-img-large" />
                                    ) : (
                                        <div className="logo-placeholder-large">
                                            <span>Upload Logo</span>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        id="logo-upload"
                                        accept="image/*"
                                        onChange={handleLogoUpload}
                                        className="hidden-input"
                                    />
                                    <label htmlFor="logo-upload" className="edit-overlay">
                                        <span>Change</span>
                                    </label>
                                </div>
                                <div className="logo-actions">
                                    <label htmlFor="logo-upload" className="btn-upload-text">
                                        Upload New Logo
                                    </label>
                                    {pendingSettings.logo && (
                                        <button
                                            className="btn-remove-text"
                                            onClick={() => setPendingSettings(prev => ({ ...prev, logo: null }))}
                                        >
                                            Remove Logo
                                        </button>
                                    )}
                                </div>
                                <p className="helper-text center">Recommended: 400x400px, PNG or JPG.</p>
                            </div>

                            <div className="form-group full-width">
                                <label>Company Name</label>
                                <input
                                    type="text"
                                    className="settings-input modern-input"
                                    value={pendingSettings.companyName}
                                    onChange={(e) => setPendingSettings(prev => ({ ...prev, companyName: e.target.value }))}
                                    placeholder="Enter your company name"
                                />
                            </div>

                            <div className="actions-footer">
                                <button className="btn-save" onClick={handleSaveSettings}>
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
