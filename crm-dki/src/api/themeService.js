
// Mock Theme Service
const THEMES = {
    default: {
        id: 'default',
        name: 'Default (Vivid Glass)',
        colors: {
            '--primary': '#4f46e5', // Indigo-600
            '--primary-hover': '#4338ca', // Indigo-700
            '--primary-foreground': '#ffffff',
            '--primary-gradient': 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',

            '--bg-page': '#f8fafc', // Slate-50
            '--bg-surface': 'rgba(255, 255, 255, 0.92)',
            '--bg-sidebar': 'rgba(255, 255, 255, 0.88)',
            '--bg-glass': 'rgba(255, 255, 255, 0.88)',
            '--bg-card': '#fff',

            '--text-primary': '#0f172a', // Slate-900
            '--text-secondary': '#334155', // Slate-700
            '--text-tertiary': '#64748b', // Slate-500
            '--text-on-primary': '#ffffff',

            '--border-color': 'rgba(226, 232, 240, 0.9)', // Slate-200
            '--border-hover': 'rgba(203, 213, 225, 1)',   // Slate-300

            '--shadow-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            '--shadow-md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            '--glass-shadow': '0 8px 32px 0 rgba(79, 70, 229, 0.1)',
            '--input-focus-ring': 'rgba(99, 102, 241, 0.4)',

            '--radius-md': '0.75rem',
            '--radius-lg': '1rem',
            '--radius-xl': '1.5rem',

            '--error': '#ef4444',
            '--success': '#10b981',
            '--success': '#10b981',
            '--warning': '#f59e0b',

            /* Card Gradients */
            '--card-gradient-1': 'linear-gradient(135deg, #fba975 0%, #f68393 100%)', // Pink/Orange
            '--card-gradient-2': 'linear-gradient(135deg, #6abcf5 0%, #4facfe 100%)', // Blue
            '--card-gradient-3': 'linear-gradient(135deg, #4bf1d0 0%, #20caa4 100%)'  // Green
        }
    },
    ocean: {
        id: 'ocean',
        name: 'Ocean Breeze',
        colors: {
            '--primary': '#0284c7', // Sky-600 (Darker for better contrast)
            '--primary-hover': '#0369a1', // Sky-700
            '--primary-foreground': '#ffffff',
            '--primary-gradient': 'linear-gradient(135deg, #0284c7 0%, #2563eb 50%, #0891b2 100%)',

            '--bg-page': '#f0f9ff', // Sky-50 (Very subtle page tint)
            /* CLEANER LOOK: Reverted surface/sidebar to white for professionalism */
            '--bg-surface': 'rgba(255, 255, 255, 0.95)',
            '--bg-sidebar': 'rgba(255, 255, 255, 0.95)',
            '--bg-glass': 'rgba(255, 255, 255, 0.90)',
            '--bg-card': 'rgba(240, 249, 255, 0.7)', // Sky-50 tint

            '--text-primary': '#0c4a6e', // Sky-900
            '--text-secondary': '#334155', // Slate-700
            '--text-tertiary': '#64748b',
            '--text-on-primary': '#ffffff',

            '--border-color': 'rgba(224, 242, 254, 0.9)', // Sky-100/200 equivalent
            '--border-hover': 'rgba(186, 230, 253, 1)',   // Sky-200

            '--shadow-sm': '0 1px 2px 0 rgba(12, 74, 110, 0.05)',
            '--shadow-md': '0 4px 6px -1px rgba(12, 74, 110, 0.08)',
            '--glass-shadow': '0 8px 32px 0 rgba(14, 165, 233, 0.1)',
            '--input-focus-ring': 'rgba(14, 165, 233, 0.4)',

            '--radius-md': '0.75rem',
            '--radius-lg': '1rem',
            '--radius-xl': '1.5rem',

            '--error': '#ef4444',
            '--success': '#10b981',
            '--success': '#10b981',
            '--warning': '#f59e0b',

            /* Card Gradients (Adapted for Ocean) */
            '--card-gradient-1': 'linear-gradient(135deg, #22d3ee 0%, #0ea5e9 100%)', // Cyan -> Sky
            '--card-gradient-2': 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)', // Sky -> Indigo
            '--card-gradient-3': 'linear-gradient(135deg, #2dd4bf 0%, #10b981 100%)'  // Teal -> Emerald
        }
    },
    sunset: {
        id: 'sunset',
        name: 'Sunset Glow',
        colors: {
            '--primary': '#ea580c', // Orange-600 (Better contrast than 500)
            '--primary-hover': '#c2410c', // Orange-700
            '--primary-foreground': '#ffffff',
            '--primary-gradient': 'linear-gradient(135deg, #ea580c 0%, #db2777 50%, #e11d48 100%)',

            '--bg-page': '#fff7ed', // Orange-50
            /* CLEANER LOOK: Neutral white surfaces */
            '--bg-surface': 'rgba(255, 255, 255, 0.95)',
            '--bg-sidebar': 'rgba(255, 255, 255, 0.95)',
            '--bg-glass': 'rgba(255, 255, 255, 0.90)',
            '--bg-card': 'rgba(255, 247, 237, 0.7)', // Orange-50 tint

            '--text-primary': '#431407', // Orange-950/Warm Gray
            '--text-secondary': '#57534e', // Stone-600
            '--text-tertiary': '#78716c',
            '--text-on-primary': '#ffffff',

            '--border-color': 'rgba(255, 237, 213, 0.9)', // Orange-100
            '--border-hover': 'rgba(254, 215, 170, 1)',   // Orange-200

            '--shadow-sm': '0 1px 2px 0 rgba(67, 20, 7, 0.05)',
            '--shadow-md': '0 4px 6px -1px rgba(67, 20, 7, 0.08)',
            '--glass-shadow': '0 8px 32px 0 rgba(234, 88, 12, 0.1)',
            '--input-focus-ring': 'rgba(249, 115, 22, 0.4)',

            '--radius-md': '0.75rem',
            '--radius-lg': '1rem',
            '--radius-xl': '1.5rem',

            '--error': '#ef4444',
            '--success': '#10b981',
            '--success': '#10b981',
            '--warning': '#f59e0b',

            /* Card Gradients (Adapted for Sunset) */
            '--card-gradient-1': 'linear-gradient(135deg, #fb923c 0%, #ef4444 100%)', // Orange -> Red
            '--card-gradient-2': 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)', // Amber -> Orange
            '--card-gradient-3': 'linear-gradient(135deg, #f43f5e 0%, #d946ef 100%)'  // Rose -> Pink
        }
    },
    midnight: {
        id: 'midnight',
        name: 'Midnight Glass',
        colors: {
            '--primary': '#818cf8', // Indigo-400 (Lighter for dark mode contrast)
            '--primary-hover': '#6366f1', // Indigo-500
            '--primary-foreground': '#ffffff',
            '--primary-gradient': 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%)',

            '--bg-page': '#0f172a', // Slate-900
            '--bg-surface': 'rgba(30, 41, 59, 0.8)', // Slate-800
            '--bg-sidebar': 'rgba(15, 23, 42, 0.9)', // Slate-950
            '--bg-glass': 'rgba(15, 23, 42, 0.7)',
            '--bg-card': 'rgba(30, 41, 59, 0.7)', // Slate-800 glassy

            '--text-primary': '#f1f5f9', // Slate-100
            '--text-secondary': '#cbd5e1', // Slate-300
            '--text-tertiary': '#94a3b8',
            '--text-on-primary': '#ffffff',

            '--border-color': 'rgba(51, 65, 85, 0.8)', // Slate-700
            '--border-hover': 'rgba(71, 85, 105, 1)',   // Slate-600

            '--shadow-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
            '--shadow-md': '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
            '--glass-shadow': '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
            '--input-focus-ring': 'rgba(129, 140, 248, 0.4)',

            '--radius-md': '0.75rem',
            '--radius-lg': '1rem',
            '--radius-xl': '1.5rem',

            '--error': '#f87171',
            '--success': '#34d399',
            '--success': '#34d399',
            '--warning': '#fbbf24',

            /* Card Gradients */
            '--card-gradient-1': 'linear-gradient(135deg, #6366f1 0%, #d946ef 100%)', // Indigo -> Fuchsia
            '--card-gradient-2': 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)', // Violet -> Blue
            '--card-gradient-3': 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)'  // Pink -> Rose
        }
    },
    stormy: {
        id: 'stormy',
        name: 'Stormy Morning',
        colors: {
            '--primary': '#6A89A7', // Blue Gray
            '--primary-hover': '#547290', // Darker Blue Gray
            '--primary-foreground': '#ffffff',
            '--primary-gradient': 'linear-gradient(135deg, #6A89A7 0%, #88BDF2 100%)', // Blue Gray to Sky Blue

            '--bg-page': '#EFF6FF', // Very light mist blue (derived to be readable)
            '--bg-surface': 'rgba(255, 255, 255, 0.92)',
            '--bg-sidebar': 'rgba(255, 255, 255, 0.95)',
            '--bg-glass': 'rgba(255, 255, 255, 0.85)',
            '--bg-card': 'rgba(255, 255, 255, 0.7)', // Semi-transparent for mist effect

            '--text-primary': '#384959', // Dark Slate
            '--text-secondary': '#64748b', // Slate-500
            '--text-tertiary': '#94a3b8',
            '--text-on-primary': '#ffffff',

            '--border-color': 'rgba(189, 221, 252, 0.5)', // Based on #BDDDFC
            '--border-hover': 'rgba(136, 189, 242, 0.8)', // Based on #88BDF2

            '--shadow-sm': '0 1px 2px 0 rgba(56, 73, 89, 0.05)',
            '--shadow-md': '0 4px 6px -1px rgba(56, 73, 89, 0.08)',
            '--glass-shadow': '0 8px 32px 0 rgba(106, 137, 167, 0.15)',
            '--input-focus-ring': 'rgba(106, 137, 167, 0.4)',

            '--radius-md': '0.75rem',
            '--radius-lg': '1rem',
            '--radius-xl': '1.5rem',

            '--error': '#ef4444',
            '--success': '#10b981',
            '--success': '#10b981',
            '--warning': '#f59e0b',

            /* Card Gradients - Stormy Theme Overrides */
            '--card-gradient-1': 'linear-gradient(135deg, #6A89A7 0%, #547290 100%)', // Blue Gray -> Darker
            '--card-gradient-2': 'linear-gradient(135deg, #88BDF2 0%, #6A89A7 100%)', // Sky Blue -> Blue Gray
            '--card-gradient-3': 'linear-gradient(135deg, #384959 0%, #547290 100%)'  // Dark Slate -> Dark Blue Gray
        }
    }
};

export const themeService = {
    fetchTheme: async () => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        const storedTheme = localStorage.getItem('app_theme_id') || 'default';
        return THEMES[storedTheme] || THEMES['default'];
    },

    updateTheme: async (themeId) => {
        await new Promise(resolve => setTimeout(resolve, 500));

        if (THEMES[themeId]) {
            localStorage.setItem('app_theme_id', themeId);
            return THEMES[themeId];
        }
        throw new Error('Theme not found');
    },

    getAvailableThemes: () => Object.values(THEMES).map(t => ({ id: t.id, name: t.name }))
};
