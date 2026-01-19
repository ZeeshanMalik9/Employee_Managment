import React, { useState, useEffect } from 'react';

const EmployeeForm = ({
    onSubmit,
    editingEmployee,
    onCancelEdit,
    existingEmails
}) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        department: '',
        salary: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editingEmployee) {
            setFormData({
                name: editingEmployee.name,
                email: editingEmployee.email,
                department: editingEmployee.department,
                salary: editingEmployee.salary.toString()
            });
            setErrors({});
        } else {
            setFormData({ name: '', email: '', department: '', salary: '' });
            setErrors({});
        }
    }, [editingEmployee]);

    const validateForm = () => {
        const newErrors = {};

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        } else {
            // Check for unique email (excluding current employee if editing)
            const emailExists = existingEmails.some(
                email => email.toLowerCase() === formData.email.toLowerCase() &&
                    (!editingEmployee || email.toLowerCase() !== editingEmployee.email.toLowerCase())
            );
            if (emailExists) {
                newErrors.email = 'This email is already registered';
            }
        }

        // Department validation
        if (!formData.department) {
            newErrors.department = 'Department is required';
        }

        // Salary validation
        if (!formData.salary) {
            newErrors.salary = 'Salary is required';
        } else if (isNaN(formData.salary) || parseFloat(formData.salary) <= 0) {
            newErrors.salary = 'Please enter a valid salary amount';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            onSubmit({
                ...formData,
                salary: parseFloat(formData.salary)
            });

            if (!editingEmployee) {
                setFormData({ name: '', email: '', department: '', salary: '' });
            }
            setErrors({});
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleCancel = () => {
        setFormData({ name: '', email: '', department: '', salary: '' });
        setErrors({});
        onCancelEdit();
    };

    return (
        <div className="card animate-fade-in">
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {editingEmployee ? '✏️ Edit Employee' : '➕ Add New Employee'}
            </h2>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-input"
                        placeholder="Enter employee name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        placeholder="employee@company.com"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="department" className="form-label">Department *</label>
                    <select
                        id="department"
                        name="department"
                        className="form-select"
                        value={formData.department}
                        onChange={handleChange}
                    >
                        <option value="">Select Department</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Sales">Sales</option>
                        <option value="HR">Human Resources</option>
                        <option value="Finance">Finance</option>
                        <option value="Operations">Operations</option>
                        <option value="Design">Design</option>
                        <option value="Product">Product</option>
                    </select>
                    {errors.department && <span className="form-error">{errors.department}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="salary" className="form-label">Annual Salary ($) *</label>
                    <input
                        type="number"
                        id="salary"
                        name="salary"
                        className="form-input"
                        placeholder="50000"
                        value={formData.salary}
                        onChange={handleChange}
                        min="0"
                        step="1000"
                    />
                    {errors.salary && <span className="form-error">{errors.salary}</span>}
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                        {editingEmployee ? '💾 Update Employee' : '➕ Add Employee'}
                    </button>
                    {editingEmployee && (
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleCancel}
                        >
                            ✕ Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default EmployeeForm;
