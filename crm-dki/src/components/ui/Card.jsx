import React from 'react';
import './Card.css';

export default function Card({ children, className = '', title, action, ...props }) {
  return (
    <div className={`card ${className}`} {...props}>
      {(title || action) && (
        <div className={`card-header ${title ? 'has-border' : ''}`}>
          {title && <h3 className="card-title">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="card-content">{children}</div>
    </div>
  );
}
