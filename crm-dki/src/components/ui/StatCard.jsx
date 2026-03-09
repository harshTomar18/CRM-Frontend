import React from 'react';
import Card from './Card';
import './StatCard.css';

const StatCard = ({ label, value, icon, iconBg, trend, ...props }) => {
    const colorMap = {
        '#6366f1': 'var(--color-purple)',
        '#10b981': 'var(--color-green)',
        '#f59e0b': 'var(--color-orange)',
        '#ef4444': 'var(--color-pink)',
        '#06b6d4': 'var(--color-blue)',
    };

    const gradientMap = {
        'var(--color-purple)': 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
        'var(--color-green)': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        'var(--color-orange)': 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        'var(--color-pink)': 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
        'var(--color-blue)': 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    };

    const resolvedColor = colorMap[iconBg] || iconBg;
    const gradient = gradientMap[resolvedColor] || iconBg;

    return (
        <Card className={`hover-scale ${props.className || ''}`} {...props}>
            <div className="stat-card-content">
                <div className="stat-text-content">
                    <p className="stat-label">{label}</p>
                    <h3 className="stat-value">{value}</h3>
                </div>

                <div
                    className="stat-icon-wrapper"
                    style={{
                        background: gradient,
                        boxShadow: `0 8px 16px -4px ${resolvedColor}50`
                    }}
                >
                    {icon}
                </div>
            </div>
        </Card>
    );
};

export default StatCard;
