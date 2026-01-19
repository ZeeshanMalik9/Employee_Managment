# Employee Management System - Frontend

A modern, responsive React-based frontend application for managing employee data with a premium dark theme UI and smooth animations.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Architecture](#architecture)
- [Components](#components)
- [API Integration](#api-integration)
- [Styling](#styling)
- [Screenshots](#screenshots)

---

## ✨ Features

### Core Functionality

- ✅ **CRUD Operations** - Create, Read, Update, Delete employees
- ✅ **Real-time Search** - Filter by name, email, or department
- ✅ **Form Validation** - Email uniqueness, required fields
- ✅ **Backend Integration** - RESTful API communication
- ✅ **Loading States** - Skeleton loaders and spinners
- ✅ **Error Handling** - User-friendly error messages

### UI/UX Features

- 🎨 **Premium Dark Theme** - Modern glassmorphism design
- 🌟 **Smooth Animations** - Staggered fade-ins, hover effects
- 📱 **Responsive Design** - Mobile, tablet, and desktop
- 🔔 **Toast Notifications** - Custom success/error messages
- 💬 **Confirmation Modals** - Prevent accidental deletions
- 🔄 **Backend Status Indicator** - Real-time connection status
- 🔍 **Enhanced Search** - Active search indicator with clear button

---

## 🛠️ Tech Stack

| Technology     | Version | Purpose                 |
| -------------- | ------- | ----------------------- |
| **React**      | 19.2.0  | UI Library              |
| **Vite**       | 7.2.4   | Build Tool & Dev Server |
| **JavaScript** | ES6+    | Programming Language    |
| **CSS3**       | -       | Styling & Animations    |
| **Fetch API**  | -       | HTTP Requests           |

### Why This Stack?

- **React**: Component-based architecture, virtual DOM
- **Vite**: Lightning-fast HMR, optimized builds
- **Vanilla CSS**: Full control, no framework overhead
- **Fetch API**: Native browser API, no dependencies

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Top navigation with stats
│   ├── SearchBar.jsx           # Search input with filters
│   ├── EmployeeForm.jsx        # Add/Edit employee form
│   ├── EmployeeList.jsx        # Employee card grid
│   ├── Toast.jsx               # Toast notification component
│   └── ConfirmModal.jsx        # Confirmation dialog
├── services/
│   └── employeeAPI.js          # API service layer
├── App.jsx                     # Main application component
├── main.jsx                    # Application entry point
└── index.css                   # Global styles & design system
```

### Component Hierarchy

```
App
├── Navbar (sticky, connection status)
├── Container
│   ├── EmployeeForm (add/edit)
│   ├── SearchBar (filter)
│   └── EmployeeList
│       └── EmployeeCard[] (grid)
├── Toast (notifications)
└── ConfirmModal (confirmations)
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 16+ and npm
- **Backend API** running on `http://localhost:8080`

### Installation

1. **Navigate to Frontend Directory**

   ```bash
   cd EmployeeManagementSystem
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Start Development Server**

   ```bash
   npm run dev
   ```

4. **Open in Browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🏗️ Architecture

### Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                     User Interface                       │
│  (React Components - Navbar, Forms, Lists, Modals)      │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│                   State Management                       │
│            (React Hooks - useState, useEffect)           │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│                    API Service Layer                     │
│          (employeeAPI.js - Centralized Requests)         │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│                   Backend REST API                       │
│            (Spring Boot on localhost:8080)               │
└─────────────────────────────────────────────────────────┘
```

### Component Communication

```
App.jsx
  ├── State: employees, loading, toast, confirmModal
  ├── Handlers: handleAdd, handleEdit, handleDelete
  │
  ├─> Navbar (props: stats, connection status)
  │
  ├─> EmployeeForm (props: onSubmit, editingEmployee)
  │   └── Emits: employee data
  │
  ├─> SearchBar (props: searchTerm, onSearchChange)
  │   └── Emits: search query
  │
  ├─> EmployeeList (props: employees, onEdit, onDelete)
  │   └─> EmployeeCard[] (props: employee data)
  │       └── Emits: edit/delete actions
  │
  ├─> Toast (props: message, type)
  │
  └─> ConfirmModal (props: title, message, onConfirm)
```

---

## 🧩 Components

### 1. **Navbar.jsx**

**Purpose**: Application header with statistics and connection status

**Props**:

- `totalEmployees`: Total count
- `activeEmployees`: Active count
- `backendConnected`: Boolean status

**Features**:

- Sticky positioning
- Glassmorphism stat cards
- Connection status badge with animation

---

### 2. **EmployeeForm.jsx**

**Purpose**: Add/Edit employee form with validation

**Props**:

- `onSubmit`: Form submission handler
- `editingEmployee`: Employee to edit (null for add)
- `onCancelEdit`: Cancel edit handler
- `existingEmails`: Array for uniqueness check

**Validation**:

- Name (required, 2-100 chars)
- Email (required, valid format, unique)
- Department (required, predefined list)
- Salary (required, positive number)

---

### 3. **EmployeeList.jsx**

**Purpose**: Display employees in responsive grid

**Props**:

- `employees`: Array of employee objects
- `onEdit`: Edit button handler
- `onDelete`: Delete button handler

**Features**:

- Staggered animations (50ms delay each)
- Empty state message
- Info boxes for details
- Salary highlight badge

---

### 4. **SearchBar.jsx**

**Purpose**: Real-time employee search

**Props**:

- `searchTerm`: Current search query
- `onSearchChange`: Search input handler

**Features**:

- Large prominent input
- Clear button with animation
- Active search indicator
- Gradient background

---

### 5. **Toast.jsx**

**Purpose**: Non-blocking notifications

**Props**:

- `message`: Notification text
- `type`: success | error | warning | info
- `onClose`: Close handler

**Features**:

- Slide-in animation
- Auto-dismiss (3 seconds)
- Manual close button
- Color-coded by type

---

### 6. **ConfirmModal.jsx**

**Purpose**: Action confirmation dialogs

**Props**:

- `isOpen`: Boolean visibility
- `title`: Modal title
- `message`: Confirmation message
- `onConfirm`: Confirm action handler
- `onCancel`: Cancel action handler
- `type`: danger | warning | info

**Features**:

- Backdrop blur
- Scale-in animation
- Prevents accidental actions
- Styled buttons

---

## 🔌 API Integration

### Service Layer: `employeeAPI.js`

Centralized API communication module.

```javascript
const API_BASE_URL = "http://localhost:8080/api/employees";
```

### Available Methods

| Method                     | Endpoint                   | Description                |
| -------------------------- | -------------------------- | -------------------------- |
| `getAllEmployees()`        | GET /api/employees         | Fetch all active employees |
| `getEmployeeById(id)`      | GET /api/employees/{id}    | Get single employee        |
| `createEmployee(data)`     | POST /api/employees        | Add new employee           |
| `updateEmployee(id, data)` | PUT /api/employees/{id}    | Update employee            |
| `deleteEmployee(id)`       | DELETE /api/employees/{id} | Soft delete                |
| `healthCheck()`            | GET /api/employees/health  | Check backend status       |

### Error Handling

All API methods include try-catch blocks and throw descriptive errors:

```javascript
try {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Request failed");
  return await response.json();
} catch (error) {
  console.error("API Error:", error);
  throw error;
}
```

---

## 🎨 Styling

### Design System

**CSS Variables** (`index.css`):

```css
:root {
  /* Colors */
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --success-color: #10b981;
  --danger-color: #ef4444;

  /* Spacing */
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;

  /* Shadows */
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.3);
  --shadow-glow: 0 0 30px rgba(102, 126, 234, 0.4);
}
```

### Key Design Elements

1. **Glassmorphism**
   - `backdrop-filter: blur(10px)`
   - Semi-transparent backgrounds
   - Subtle borders

2. **Smooth Animations**
   - Fade-in: `fadeIn 0.25s ease-out`
   - Hover transforms: `translateY(-4px)`
   - Staggered delays

3. **Color Scheme**
   - Background: `#0f172a` (dark navy)
   - Cards: `#1e293b` (slate)
   - Primary: Purple-blue gradient
   - Accents: Green (success), Red (danger)

---

## 📸 Screenshots

### Main Dashboard

- Employee form at top
- Search bar below
- Employee grid with cards
- Responsive layout

### Toast Notifications

- Top-right corner
- Success: Green with ✅
- Error: Red with ❌
- Auto-dismiss animation

### Confirmation Modal

- Centered with backdrop
- Delete icon 🗑️
- Styled buttons
- Scale-in animation

### Connection Status

- Navbar indicator
- Green: "API Connected"
- Red: "API Offline"
- Pulse animation when connected

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Add new employee
- [ ] Edit employee details
- [ ] Delete employee (confirms)
- [ ] Search by name
- [ ] Search by email
- [ ] Search by department
- [ ] Clear search
- [ ] Refresh data
- [ ] Test with backend offline
- [ ] Test form validation
- [ ] Test email uniqueness
- [ ] Test responsive layout

---

## 📦 Build & Deploy

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
# Output: dist/
```

### Preview Production Build

```bash
npm run preview
```

### Deployment Options

1. **Netlify** - Drag & drop `dist/` folder
2. **Vercel** - Connect GitHub repo
3. **GitHub Pages** - Use `gh-pages` package
4. **AWS S3** - Static website hosting

**Environment Variables**:

```javascript
// Create .env file
VITE_API_BASE_URL=http://localhost:8080/api/employees
```

---

## 🐛 Troubleshooting

### Backend Not Connected

**Symptom**: Red "API Offline" badge

**Solutions**:

1. Start backend: `mvnw.cmd spring-boot:run`
2. Check backend URL in `employeeAPI.js`
3. Verify CORS settings

### CORS Errors

**Symptom**: Network errors in console

**Solutions**:

1. Backend must allow `http://localhost:5173`
2. Check `WebConfig.java` in backend
3. Restart backend after changes

### Data Not Loading

**Symptom**: Empty list, spinner forever

**Solutions**:

1. Check browser console for errors
2. Verify MySQL is running
3. Test backend: `http://localhost:8080/api/employees`
4. Click Refresh button

---

## 🔮 Future Enhancements

- [ ] Pagination for large datasets
- [ ] Advanced filters (department, salary range)
- [ ] Export to CSV/PDF
- [ ] Employee profiles with photos
- [ ] Department-wise analytics
- [ ] Dark/Light theme toggle
- [ ] Accessibility improvements
- [ ] Unit tests with Vitest
- [ ] E2E tests with Playwright

---

## 📄 License

This project is part of a placement project portfolio.

---

## 👨‍💻 Author

Created as a modern full-stack employee management solution.

**Frontend Stack**: React + Vite + Vanilla CSS  
**Design**: Premium dark theme with glassmorphism  
**Architecture**: Component-based, service layer pattern
