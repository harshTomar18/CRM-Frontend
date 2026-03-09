
import React, { createContext, useContext, useState, useEffect } from 'react';
import { themeService } from '../api/themeService';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTheme = async () => {
            try {
                const theme = await themeService.fetchTheme();
                applyTheme(theme);
            } catch (error) {
                console.error('Failed to load theme:', error);
            } finally {
                setLoading(false);
            }
        };

        loadTheme();
    }, []);

    const applyTheme = (theme) => {
        setCurrentTheme(theme);
        const root = document.documentElement;

        // Apply CSS variables
        Object.entries(theme.colors).forEach(([property, value]) => {
            root.style.setProperty(property, value);
        });
    };

    const updateTheme = async (themeId) => {
        try {
            setLoading(true);
            const newTheme = await themeService.updateTheme(themeId);
            applyTheme(newTheme);
            return true;
        } catch (error) {
            console.error('Failed to update theme:', error);
            return false;
        } finally {
            setLoading(false);
        }
    };

    return (
        <ThemeContext.Provider value={{ currentTheme, updateTheme, loading }}>
            {!loading ? children : <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading Theme...</div>}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
