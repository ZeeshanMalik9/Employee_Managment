import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import Toast from './components/Toast';
import ConfirmModal from './components/ConfirmModal';
import employeeAPI from './services/employeeAPI';
import './index.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [backendConnected, setBackendConnected] = useState(false);
  const [error, setError] = useState(null);

  // Toast state
  const [toast, setToast] = useState(null);

  // Confirm modal state
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: null
  });

  // Check backend connection and load employees on mount
  useEffect(() => {
    checkBackendConnection();
    loadEmployees();
  }, []);

  // Auto-close toast after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Show confirmation modal
  const showConfirm = (title, message, onConfirm) => {
    setConfirmModal({
      isOpen: true,
      title,
      message,
      onConfirm
    });
  };

  // Close confirmation modal
  const closeConfirm = () => {
    setConfirmModal({
      isOpen: false,
      title: '',
      message: '',
      onConfirm: null
    });
  };

  // Check if backend is running
  const checkBackendConnection = async () => {
    try {
      await employeeAPI.healthCheck();
      setBackendConnected(true);
      console.log('✅ Backend connected successfully');
    } catch (error) {
      setBackendConnected(false);
      console.error('❌ Backend connection failed:', error);
    }
  };

  // Load all employees from backend
  const loadEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeeAPI.getAllEmployees();
      setEmployees(data);
      console.log('Loaded employees:', data);
    } catch (error) {
      setError('Failed to load employees. Make sure backend is running on port 8080.');
      console.error('Error loading employees:', error);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  // Get all active employees
  const activeEmployees = employees.filter(emp => emp.status === 'ACTIVE');

  // Filter employees based on search term
  const filteredEmployees = activeEmployees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get all existing emails for validation
  const existingEmails = employees
    .filter(emp => emp.status === 'ACTIVE')
    .map(emp => emp.email);

  // Add new employee
  const handleAddEmployee = async (employeeData) => {
    try {
      const newEmployee = await employeeAPI.createEmployee(employeeData);
      setEmployees([...employees, newEmployee]);
      showToast(`Employee "${employeeData.name}" added successfully!`, 'success');
    } catch (error) {
      const errorMessage = error.message || 'Failed to add employee';
      showToast(errorMessage, 'error');
      console.error('Error adding employee:', error);
    }
  };

  // Update existing employee
  const handleUpdateEmployee = async (employeeData) => {
    try {
      const updatedEmployee = await employeeAPI.updateEmployee(editingEmployee.id, employeeData);
      setEmployees(employees.map(emp =>
        emp.id === editingEmployee.id ? updatedEmployee : emp
      ));
      setEditingEmployee(null);
      showToast(`Employee "${employeeData.name}" updated successfully!`, 'success');
    } catch (error) {
      const errorMessage = error.message || 'Failed to update employee';
      showToast(errorMessage, 'error');
      console.error('Error updating employee:', error);
    }
  };

  // Handle form submission (add or update)
  const handleFormSubmit = (employeeData) => {
    if (editingEmployee) {
      handleUpdateEmployee(employeeData);
    } else {
      handleAddEmployee(employeeData);
    }
  };

  // Edit employee
  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Soft delete employee (set status to INACTIVE)
  const handleDeleteEmployee = (id) => {
    const employee = employees.find(emp => emp.id === id);
    if (!employee) return;

    showConfirm(
      'Delete Employee',
      `Are you sure you want to delete "${employee.name}"? This will mark them as INACTIVE.`,
      async () => {
        try {
          await employeeAPI.deleteEmployee(id);

          // Update local state to reflect soft delete
          setEmployees(employees.map(emp =>
            emp.id === id ? { ...emp, status: 'INACTIVE' } : emp
          ));

          // If we were editing this employee, clear the form
          if (editingEmployee && editingEmployee.id === id) {
            setEditingEmployee(null);
          }

          showToast(`Employee "${employee.name}" has been marked as INACTIVE.`, 'success');
          closeConfirm();
        } catch (error) {
          showToast(`Failed to delete employee: ${error.message}`, 'error');
          console.error('Error deleting employee:', error);
          closeConfirm();
        }
      }
    );
  };

  // Cancel edit mode
  const handleCancelEdit = () => {
    setEditingEmployee(null);
  };

  // Calculate statistics
  const totalEmployees = employees.length;
  const activeCount = activeEmployees.length;

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '3rem' }}>
      <Navbar
        totalEmployees={totalEmployees}
        activeEmployees={activeCount}
        backendConnected={backendConnected}
      />

      <div className="container">
        {/* Backend Connection Status */}
        {!backendConnected && (
          <div style={{
            padding: '1rem 1.5rem',
            marginBottom: '1.5rem',
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid var(--danger-color)',
            borderRadius: 'var(--border-radius)',
            color: 'var(--danger-color)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <span style={{ fontSize: '1.5rem' }}>⚠️</span>
            <div>
              <strong>Backend Not Connected</strong>
              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Make sure the Spring Boot backend is running on port 8080
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div style={{
            padding: '1rem 1.5rem',
            marginBottom: '1.5rem',
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid var(--danger-color)',
            borderRadius: 'var(--border-radius)',
            color: 'var(--danger-color)'
          }}>
            {error}
          </div>
        )}

        {/* Employee Form Section */}
        <section style={{ marginBottom: '3rem' }}>
          <EmployeeForm
            onSubmit={handleFormSubmit}
            editingEmployee={editingEmployee}
            onCancelEdit={handleCancelEdit}
            existingEmails={existingEmails}
          />
        </section>

        {/* Employee List Section */}
        <section>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <h2 style={{ margin: 0 }}>
              👥 Active Employees
              <span style={{
                marginLeft: '0.75rem',
                fontSize: '1rem',
                color: 'var(--text-muted)',
                fontWeight: '400'
              }}>
                ({filteredEmployees.length} {filteredEmployees.length === 1 ? 'employee' : 'employees'})
              </span>
            </h2>

            <button
              onClick={loadEmployees}
              className="btn btn-secondary btn-sm"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Loading...
                </>
              ) : (
                <>
                  🔄 Refresh
                </>
              )}
            </button>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
          </div>

          {loading ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <div className="spinner" style={{
                width: '50px',
                height: '50px',
                margin: '0 auto 1rem',
                borderWidth: '4px'
              }}></div>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Loading employees...
              </p>
            </div>
          ) : (
            <EmployeeList
              employees={filteredEmployees}
              onEdit={handleEditEmployee}
              onDelete={handleDeleteEmployee}
            />
          )}
        </section>
      </div>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        onConfirm={confirmModal.onConfirm}
        onCancel={closeConfirm}
      />
    </div>
  );
}

export default App;
