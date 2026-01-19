import React from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    const colors = {
        success: {
            bg: 'rgba(16, 185, 129, 0.15)',
            border: 'var(--success-color)',
            icon: 'var(--success-color)'
        },
        error: {
            bg: 'rgba(239, 68, 68, 0.15)',
            border: 'var(--danger-color)',
            icon: 'var(--danger-color)'
        },
        warning: {
            bg: 'rgba(245, 158, 11, 0.15)',
            border: 'var(--warning-color)',
            icon: 'var(--warning-color)'
        },
        info: {
            bg: 'rgba(59, 130, 246, 0.15)',
            border: 'var(--info-color)',
            icon: 'var(--info-color)'
        }
    };

    const style = colors[type];

    return (
        <div style={{
            position: 'fixed',
            top: '2rem',
            right: '2rem',
            minWidth: '350px',
            maxWidth: '500px',
            background: style.bg,
            backdropFilter: 'blur(20px)',
            border: `2px solid ${style.border}`,
            borderRadius: '12px',
            padding: '1.25rem 1.5rem',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            zIndex: 10000,
            animation: 'slideInRight 0.3s ease-out, fadeOut 0.3s ease-in 2.7s forwards'
        }}>
            <span style={{
                fontSize: '2rem',
                color: style.icon,
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
            }}>
                {icons[type]}
            </span>
            <p style={{
                margin: 0,
                color: 'var(--text-primary)',
                fontSize: '0.9375rem',
                fontWeight: '500',
                flex: 1
            }}>
                {message}
            </p>
            <button
                onClick={onClose}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    fontSize: '1.25rem',
                    cursor: 'pointer',
                    padding: '0.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'none';
                    e.currentTarget.style.color = 'var(--text-muted)';
                }}
            >
                ✕
            </button>

            <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }
      `}</style>
        </div>
    );
};

export default Toast;
