import React from 'react';

const EmployeeList = ({ employees, onEdit, onDelete }) => {
    if (employees.length === 0) {
        return (
            <div className="card" style={{
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
            }}>
                <div className="empty-state">
                    <div className="empty-state-icon">📭</div>
                    <h3 style={{ marginBottom: '0.5rem' }}>No Employees Found</h3>
                    <p style={{ margin: 0 }}>Add your first employee to get started or adjust your search criteria.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-3">
            {employees.map((employee, index) => (
                <div
                    key={employee.id}
                    className="card animate-fade-in"
                    style={{
                        animationDelay: `${index * 50}ms`
                    }}
                >
                    {/* Header with ID and Status Badge */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1.25rem',
                        paddingBottom: '0.75rem',
                        borderBottom: '1px solid var(--border-color)'
                    }}>
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-muted)',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            background: 'rgba(102, 126, 234, 0.1)',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '6px'
                        }}>
                            ID: {employee.id}
                        </div>
                        <span className={`badge ${employee.status === 'ACTIVE' ? 'badge-success' : 'badge-danger'}`}>
                            {employee.status}
                        </span>
                    </div>

                    {/* Employee Name */}
                    <h3 style={{
                        marginBottom: '1rem',
                        fontSize: '1.375rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>👤</span>
                        {employee.name}
                    </h3>

                    {/* Employee Details */}
                    <div style={{
                        marginBottom: '1.25rem',
                        fontSize: '0.9375rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.5rem',
                            background: 'rgba(102, 126, 234, 0.05)',
                            borderRadius: '8px'
                        }}>
                            <span style={{ fontSize: '1.25rem' }}>📧</span>
                            <span style={{ wordBreak: 'break-word', fontSize: '0.875rem' }}>{employee.email}</span>
                        </div>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.5rem',
                            background: 'rgba(102, 126, 234, 0.05)',
                            borderRadius: '8px'
                        }}>
                            <span style={{ fontSize: '1.25rem' }}>🏢</span>
                            <span style={{ fontWeight: '500' }}>{employee.department}</span>
                        </div>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.5rem',
                            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
                            borderRadius: '8px',
                            border: '1px solid rgba(16, 185, 129, 0.2)'
                        }}>
                            <span style={{ fontSize: '1.25rem' }}>💰</span>
                            <span style={{
                                fontWeight: '700',
                                color: 'var(--success-color)',
                                fontSize: '1.125rem'
                            }}>
                                ${employee.salary.toLocaleString()}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>/year</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div style={{
                        display: 'flex',
                        gap: '0.75rem',
                        marginTop: '1.25rem',
                        paddingTop: '1.25rem',
                        borderTop: '1px solid var(--border-color)'
                    }}>
                        <button
                            onClick={() => onEdit(employee)}
                            className="btn btn-primary btn-sm"
                            style={{ flex: 1 }}
                        >
                            ✏️ Edit
                        </button>
                        <button
                            onClick={() => onDelete(employee.id)}
                            className="btn btn-danger btn-sm"
                            style={{ flex: 1 }}
                        >
                            🗑️ Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default EmployeeList;
