import React from 'react';

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel, type = 'danger' }) => {
    if (!isOpen) return null;

    const icons = {
        danger: '🗑️',
        warning: '⚠️',
        info: 'ℹ️'
    };

    const colors = {
        danger: 'var(--danger-color)',
        warning: 'var(--warning-color)',
        info: 'var(--info-color)'
    };

    return (
        <>
            {/* Backdrop */}
            <div
                onClick={onCancel}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0, 0, 0, 0.7)',
                    backdropFilter: 'blur(8px)',
                    zIndex: 9999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    animation: 'fadeIn 0.2s ease-out'
                }}
            >
                {/* Modal */}
                <div
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        background: 'var(--bg-card)',
                        border: `2px solid ${colors[type]}`,
                        borderRadius: '16px',
                        padding: '2rem',
                        maxWidth: '500px',
                        width: '100%',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 0, 0, 0.3)',
                        animation: 'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                >
                    {/* Icon */}
                    <div style={{
                        fontSize: '4rem',
                        textAlign: 'center',
                        marginBottom: '1rem',
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                    }}>
                        {icons[type]}
                    </div>

                    {/* Title */}
                    <h2 style={{
                        fontSize: '1.75rem',
                        fontWeight: '700',
                        color: 'var(--text-primary)',
                        textAlign: 'center',
                        marginBottom: '1rem'
                    }}>
                        {title}
                    </h2>

                    {/* Message */}
                    <p style={{
                        fontSize: '1rem',
                        color: 'var(--text-secondary)',
                        textAlign: 'center',
                        marginBottom: '2rem',
                        lineHeight: '1.6'
                    }}>
                        {message}
                    </p>

                    {/* Buttons */}
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        justifyContent: 'center'
                    }}>
                        <button
                            onClick={onCancel}
                            className="btn btn-secondary"
                            style={{
                                minWidth: '120px'
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onConfirm}
                            className="btn btn-danger"
                            style={{
                                minWidth: '120px'
                            }}
                        >
                            Confirm
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes scaleIn {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
        </>
    );
};

export default ConfirmModal;
