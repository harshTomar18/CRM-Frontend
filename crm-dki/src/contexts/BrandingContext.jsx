import React, { createContext, useContext, useState, useEffect } from 'react';

const BrandingContext = createContext();

export const BrandingProvider = ({ children }) => {
    const [branding, setBranding] = useState({
        logo: null, // Base64 string or URL
        companyName: 'CRM',
    });

    useEffect(() => {
        const savedBranding = localStorage.getItem('app_branding');
        if (savedBranding) {
            try {
                setBranding(JSON.parse(savedBranding));
            } catch (e) {
                console.error("Failed to parse branding settings", e);
            }
        }
    }, []);

    const updateBranding = (newBranding) => {
        setBranding((prev) => {
            const updated = { ...prev, ...newBranding };
            localStorage.setItem('app_branding', JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <BrandingContext.Provider value={{ branding, updateBranding }}>
            {children}
        </BrandingContext.Provider>
    );
};

export const useBranding = () => {
    const context = useContext(BrandingContext);
    if (!context) {
        throw new Error('useBranding must be used within a BrandingProvider');
    }
    return context;
};
