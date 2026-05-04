import React from 'react';

const StatCard = ({ title, value, icon, color = 'primary' }) => {
  const colorMap = {
    primary: 'text-blue-500 bg-blue-500/10',
    success: 'text-emerald-500 bg-emerald-500/10',
    warning: 'text-amber-500 bg-amber-500/10',
    danger: 'text-red-500 bg-red-500/10',
  };

  const cssColors = {
    primary: { text: 'var(--accent-primary)', bg: 'rgba(59, 130, 246, 0.1)' },
    success: { text: 'var(--success)', bg: 'rgba(16, 185, 129, 0.1)' },
    warning: { text: 'var(--warning)', bg: 'rgba(245, 158, 11, 0.1)' },
    danger: { text: 'var(--danger)', bg: 'rgba(239, 68, 68, 0.1)' },
  }

  const selectedColor = cssColors[color] || cssColors.primary;

  return (
    <div className="glass-card animate-fade-in flex items-center justify-between">
      <div>
        <p className="input-label mb-1">{title}</p>
        <h3 style={{ fontSize: '2rem', margin: 0 }}>{value}</h3>
      </div>
      <div 
        style={{ 
          padding: '1rem', 
          borderRadius: '50%', 
          backgroundColor: selectedColor.bg,
          color: selectedColor.text,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {icon}
      </div>
    </div>
  );
};

export default StatCard;
