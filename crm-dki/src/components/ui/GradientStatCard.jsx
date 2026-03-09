import React from 'react';
import './GradientStatCard.css';

const GradientStatCard = ({ title, value, trendText, icon, variant = 'pink', className = '' }) => {
    return (
        <div className={`gradient-stat-card variant-${variant} ${className}`}>
            <div className="gsc-content">
                <div className="gsc-info">
                    <h4>{title}</h4>
                    <h2 className="gsc-value">{value}</h2>
                    <div className="gsc-trend">
                        {trendText}
                    </div>
                </div>
                <div className="gsc-icon">
                    {icon}
                </div>
            </div>

            {/* Decorative Overlay Circles */}
            <div className="gsc-circle gsc-circle-1" />
            <div className="gsc-circle gsc-circle-2" />
        </div>
    );
};

export default GradientStatCard;
