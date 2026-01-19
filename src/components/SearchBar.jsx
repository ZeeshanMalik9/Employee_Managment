import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange }) => {
    return (
        <div className="card" style={{
            padding: '0',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
        }}>
            <div style={{ position: 'relative', padding: '1.5rem' }}>
                <div style={{
                    position: 'absolute',
                    left: '2.5rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: '1.5rem',
                    filter: 'grayscale(50%)',
                    pointerEvents: 'none'
                }}>
                    🔍
                </div>
                <input
                    type="text"
                    className="form-input"
                    placeholder="Search employees by name, email, or department..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    style={{
                        paddingLeft: '4rem',
                        paddingRight: searchTerm ? '3.5rem' : '1rem',
                        fontSize: '1rem',
                        height: '3.5rem',
                        background: 'var(--bg-input)',
                        border: '2px solid var(--border-color)'
                    }}
                />
                {searchTerm && (
                    <button
                        onClick={() => onSearchChange('')}
                        style={{
                            position: 'absolute',
                            right: '2.5rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'rgba(239, 68, 68, 0.2)',
                            border: '1px solid var(--danger-color)',
                            color: 'var(--danger-color)',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            padding: '0.5rem 0.75rem',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontWeight: '600',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--danger-color)';
                            e.currentTarget.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                            e.currentTarget.style.color = 'var(--danger-color)';
                        }}
                        aria-label="Clear search"
                    >
                        ✕ Clear
                    </button>
                )}
            </div>

            {searchTerm && (
                <div style={{
                    padding: '0.75rem 1.5rem',
                    background: 'rgba(102, 126, 234, 0.1)',
                    borderTop: '1px solid var(--border-color)',
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)'
                }}>
                    🔎 Searching for: <strong style={{ color: 'var(--text-primary)' }}>"{searchTerm}"</strong>
                </div>
            )}
        </div>
    );
};

export default SearchBar;
