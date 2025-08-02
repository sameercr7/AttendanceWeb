# Attendance System Backend Integration Contracts

## Overview
This document outlines the API contracts, data structures, and integration points for the MSCAPE Attendance System backend implementation.

## Authentication & Authorization

### Login Endpoint
- **Endpoint**: `POST /api/auth/login`
- **Purpose**: Authenticate users (admin/employee)
- **Request**: 
```json
{
  "username": "string",
  "password": "string"
}
```
- **Response**:
```json
{
  "success": boolean,
  "user": {
    "id": "string",
    "username": "string", 
    "name": "string",
    "role": "admin" | "employee",
    "employeeData": {...} // Only for employees
  },
  "token": "string" // JWT token
}
```

### Credentials (Currently Mocked)
- Admin: username="MasterAdmin", password="pass"
- Employee: username="user", password="pass" (maps to Lokesh Kumar)

## Data Models

### Employee Model
```json
{
  "id": "string",
  "username": "string",
  "name": "string",
  "role": "string",
  "department": "string",
  "email": "string",
  "phone": "string",
  "profileImage": "string",
  "workMode": "Office" | "Home" | "Field",
  "isOnline": boolean,
  "attendanceToday": {
    "punchIn": "string",
    "punchOut": "string",
    "workingHours": "string",
    "status": "Working" | "Completed"
  },
  "leaveBalance": {
    "remaining": number,
    "used": number,
    "total": number,
    "annual": number,
    "sick": number,
    "personal": number
  },
  "projects": [Project]
}
```

### Project Model
```json
{
  "id": "string",
  "name": "string",
  "projectId": "string",
  "status": "In Progress" | "Completed" | "Planning" | "Ongoing",
  "progress": number,
  "todayHours": "string",
  "totalHours": "string",
  "deadline": "string",
  "assignedTo": "string", // Employee name
  "assignedToId": "string", // Employee ID
  "assignedToRole": "string",
  "assignedToImage": "string"
}
```

### Leave Request Model
```json
{
  "id": "string",
  "employeeId": "string",
  "employeeName": "string",
  "type": "Annual Leave" | "Sick Leave" | "Personal Leave" | "Emergency Leave",
  "startDate": "string",
  "endDate": "string",
  "days": number,
  "reason": "string",
  "status": "Pending" | "Approved" | "Denied",
  "appliedDate": "string",
  "approver": "string"
}
```

## API Endpoints Required

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/employee/:id` - Get employee dashboard data

### Employees (Admin only)
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee details
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Attendance
- `POST /api/attendance/punch-in` - Punch in
- `POST /api/attendance/punch-out` - Punch out
- `GET /api/attendance/employee/:id` - Get employee attendance
- `GET /api/attendance/today` - Get today's attendance summary

### Projects
- `GET /api/projects` - Get projects (filtered by user role)
- `GET /api/projects/:id` - Get project details
- `POST /api/projects` - Create new project (admin only)
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project (admin only)
- `POST /api/projects/:id/start-timer` - Start project timer
- `POST /api/projects/:id/stop-timer` - Stop project timer

### Leave Management
- `GET /api/leaves` - Get leave requests (filtered by user role)
- `POST /api/leaves` - Create new leave request
- `PUT /api/leaves/:id` - Update leave request
- `PUT /api/leaves/:id/approve` - Approve leave request (admin only)
- `PUT /api/leaves/:id/deny` - Deny leave request (admin only)
- `GET /api/leaves/balance/:employeeId` - Get employee leave balance

## Mock Data to Replace

### Frontend Mock Data (mockData.js)
Currently using:
- `mockEmployees` - Replace with real employee data from database
- `mockLeaveRequests` - Replace with real leave requests from database
- `mockMeetings` - Replace with real meeting data
- `mockHolidays` - Replace with real holiday data
- `adminCredentials` & `employeeCredentials` - Replace with real authentication

### Components Using Mock Data
1. **Dashboard.jsx**: Uses mockEmployees, mockLeaveRequests, mockMeetings, mockHolidays
2. **Projects.jsx**: Uses mockEmployees for project assignments
3. **LeaveManagement.jsx**: Uses mockLeaveRequests, mockEmployees
4. **TeamManagement.jsx**: Uses mockEmployees, mockLeaveRequests
5. **Login.jsx**: Uses adminCredentials, employeeCredentials

## Frontend Integration Points

### Authentication Flow
1. Login component sends credentials to `/api/auth/login`
2. Store JWT token in localStorage/sessionStorage
3. Add token to all subsequent API requests
4. Handle token expiration and refresh

### Data Fetching Strategy
- Replace all mock data imports with API calls
- Implement loading states for all data fetching
- Add error handling for failed API requests
- Use React hooks (useState, useEffect) for state management

### Real-time Updates (Future Enhancement)
- WebSocket integration for real-time attendance updates
- Live notifications for leave approvals/denials
- Real-time project timer updates

## Database Schema

### Collections Needed
1. **users** - Store user authentication and basic info
2. **employees** - Store employee details and profiles
3. **attendance** - Store daily attendance records
4. **projects** - Store project information
5. **leave_requests** - Store leave applications
6. **holidays** - Store company holidays
7. **meetings** - Store meeting information

### Key Relationships
- Users -> Employees (1:1)
- Employees -> Projects (many:many)
- Employees -> Leave Requests (1:many)
- Employees -> Attendance Records (1:many)

## Implementation Priority

### Phase 1: Core Authentication & Dashboard
1. Implement authentication endpoints
2. Replace login mock data with real authentication
3. Create employee dashboard API
4. Replace dashboard mock data

### Phase 2: Employee Management (Admin)
1. Implement employee CRUD operations
2. Team management APIs
3. Replace team management mock data

### Phase 3: Attendance System
1. Punch in/out functionality
2. Time tracking APIs
3. Attendance reporting

### Phase 4: Project & Leave Management
1. Project management APIs
2. Leave request workflow
3. Approval system for admins

## Security Considerations
- JWT token-based authentication
- Role-based access control (RBAC)
- Input validation and sanitization
- Password hashing (bcrypt)
- Rate limiting on authentication endpoints

## Error Handling Standards
```json
{
  "success": false,
  "error": {
    "code": "string",
    "message": "string",
    "details": object
  }
}
```

## Testing Requirements
- Unit tests for all API endpoints
- Integration tests for authentication flow
- Test different user roles and permissions
- Test data validation and error scenarios