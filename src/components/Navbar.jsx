import React from 'react';

const Navbar = ({ totalEmployees, activeEmployees, backendConnected }) => {
  return (
    <nav style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '1.5rem 0',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
      marginBottom: '2.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backdropFilter: 'blur(10px)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        {/* Logo and Title Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            fontSize: '2.5rem',
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
          }}>
            🏢
          </div>
          <div>
            <h1 style={{
              fontSize: '1.75rem',
              fontWeight: '700',
              marginBottom: '0.25rem',
              color: 'white',
              textShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}>
              Employee Management
            </h1>
            <p style={{
              fontSize: '0.875rem',
              color: 'rgba(255, 255, 255, 0.9)',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              Manage your workforce efficiently
              {backendConnected !== undefined && (
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  fontSize: '0.75rem',
                  padding: '0.25rem 0.5rem',
                  background: backendConnected
                    ? 'rgba(16, 185, 129, 0.3)'
                    : 'rgba(239, 68, 68, 0.3)',
                  borderRadius: '4px',
                  border: `1px solid ${backendConnected ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)'}`
                }}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: backendConnected ? '#10b981' : '#ef4444',
                    animation: backendConnected ? 'pulse 2s infinite' : 'none'
                  }}></span>
                  {backendConnected ? 'API Connected' : 'API Offline'}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Statistics Section */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          alignItems: 'center'
        }}>
          {/* Total Employees Card */}
          <div style={{
            textAlign: 'center',
            padding: '0.875rem 1.5rem',
            background: 'rgba(255, 255, 255, 0.25)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            minWidth: '100px',
            transition: 'all 0.3s ease'
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: 'white',
              lineHeight: 1,
              marginBottom: '0.25rem',
              textShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}>
              {totalEmployees}
            </div>
            <div style={{
              fontSize: '0.75rem',
              color: 'rgba(255, 255, 255, 0.95)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: '600'
            }}>
              Total
            </div>
          </div>

          {/* Active Employees Card */}
          <div style={{
            textAlign: 'center',
            padding: '0.875rem 1.5rem',
            background: 'rgba(16, 185, 129, 0.3)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(16, 185, 129, 0.5)',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            minWidth: '100px',
            transition: 'all 0.3s ease'
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: 'white',
              lineHeight: 1,
              marginBottom: '0.25rem',
              textShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}>
              {activeEmployees}
            </div>
            <div style={{
              fontSize: '0.75rem',
              color: 'rgba(255, 255, 255, 0.95)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: '600'
            }}>
              Active
            </div>
          </div>
        </div>
      </div>

      {/* Pulse Animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
