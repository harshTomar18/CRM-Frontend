import React from 'react';
import './Input.css';

export default function Input({ label, error, ...props }) {
    return (
        <div className="input-wrapper">
            {label && <label className="input-label">{label}</label>}
            <input
                className="input-field"
                {...props}
            />
            {error && <span className="input-error">{error}</span>}
        </div>
    );
}
