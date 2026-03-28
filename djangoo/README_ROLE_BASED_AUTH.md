# Role-Based Authentication Implementation

This document describes the implementation of role-based authentication for Manager and Intern users using the same authentication system.

## Overview

The system now supports three user roles:
- **Admin**: Full access to all features
- **Manager**: Can create, update, and delete projects and tasks
- **Intern**: Can view projects and tasks, but cannot create new ones

## Backend Implementation

### 1. User Model (Already Existed)
Located in `core/accounts/models.py`:
```python
class User(AbstractUser):
    ROLE_CHOICES = (
        ('admin', 'Admin'),
        ('manager', 'Manager'),
        ('intern', 'Intern'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
```

### 2. Serializers
Created `core/accounts/serializers.py`:
- `UserSerializer`: Serializes user information including role
- `LoginSerializer`: Validates login credentials

### 3. Login View
Updated `core/accounts/views.py`:
- Returns user information including role upon successful login
- Uses proper HTTP status codes (200 for success, 401 for unauthorized)

### 4. Role-Based Access Control
Created `core/accounts/decorators.py`:
- `@role_required(allowed_roles)` decorator for endpoint protection
- Checks user authentication and role permissions

### 5. Protected Endpoints
Updated all viewsets to include role-based access control:

#### Tasks (`core/tasks/views.py`):
- **List**: All roles (admin, manager, intern)
- **Create/Update/Delete**: Only admin and manager

#### Projects (`core/projects/views.py`):
- **List**: All roles with role-based filtering
- **Create/Update/Delete**: Only admin and manager

#### Chatbot (`core/chatbot/views.py`):
- **All operations**: All roles (admin, manager, intern)

## Frontend Implementation

### 1. Login Component
Updated `frontend/src/pages/Login.js`:
- Accepts `setUser` prop to store user information
- Stores user data in localStorage
- Uses correct login endpoint (`/api/login/`)

### 2. App Component
Updated `frontend/src/App.js`:
- Manages user state across the application
- Passes user information to all pages
- Displays user role in navbar

### 3. Page Components
Updated all page components to accept and display user information:

#### Dashboard (`frontend/src/pages/Dashboard.js`):
- Shows welcome message with username and role
- Displays role information prominently

#### Tasks (`frontend/src/pages/Tasks.js`):
- Shows role-based information
- Interns see informational message about permissions

#### Projects (`frontend/src/pages/Projects.js`):
- Shows role-based information
- Interns see informational message about permissions
- Form only visible to non-intern roles

#### Chatbot (`frontend/src/pages/Chatbot.js`):
- Shows welcome message with role information

## Key Features

### 1. Same Login System
- All roles use the same login endpoint (`/api/login/`)
- Same authentication mechanism for all users
- Consistent login experience across roles

### 2. Role-Based Access Control
- Backend decorators enforce permissions
- Frontend components adapt based on user role
- Clear feedback about permissions

### 3. User Experience
- Role information displayed throughout the application
- Contextual messages for different permission levels
- Graceful handling of permission restrictions

## Testing

### Manual Testing
1. Create test users in Django admin with different roles
2. Test login with each role
3. Verify access to different features based on role
4. Check that frontend displays appropriate role information

### Automated Testing
Run the test script:
```bash
python test_login.py
```

This script tests:
- Login functionality for all roles
- Proper response format with user information
- Error handling for invalid credentials

## API Endpoints

### Authentication
- `POST /api/login/` - User login (returns user info + role)

### Protected Endpoints
- `GET /api/dashboard/` - Dashboard data (all roles)
- `GET /api/projects/` - List projects (all roles, filtered by role)
- `POST /api/projects/` - Create project (admin, manager only)
- `GET /api/tasks/` - List tasks (all roles)
- `POST /api/tasks/` - Create task (admin, manager only)
- `POST /api/chatbot/` - Chatbot interaction (all roles)

## Security Features

1. **Authentication Required**: All endpoints require valid authentication
2. **Role Validation**: Each endpoint validates required roles
3. **Permission Denial**: Proper 403 responses for insufficient permissions
4. **Data Filtering**: Projects are filtered based on user role

## Files Modified/Created

### Backend
- `core/accounts/serializers.py` (created)
- `core/accounts/views.py` (updated)
- `core/accounts/decorators.py` (created)
- `core/tasks/views.py` (updated)
- `core/projects/views.py` (updated)
- `core/chatbot/views.py` (updated)

### Frontend
- `frontend/src/App.js` (updated)
- `frontend/src/pages/Login.js` (updated)
- `frontend/src/pages/Dashboard.js` (updated)
- `frontend/src/pages/Tasks.js` (updated)
- `frontend/src/pages/Projects.js` (updated)
- `frontend/src/pages/Chatbot.js` (updated)

### Testing
- `test_login.py` (created)

## Usage

1. **Start Django Server**:
   ```bash
   cd core
   python manage.py runserver
   ```

2. **Start React Frontend**:
   ```bash
   cd frontend
   npm start
   ```

3. **Create Users**:
   - Access Django admin at `/admin`
   - Create users with appropriate roles
   - Set passwords for test users

4. **Test Login**:
   - Navigate to the login page
   - Login with different user roles
   - Verify role-based functionality

## Future Enhancements

1. **Role-Based Navigation**: Hide/show navigation items based on role
2. **Permission-Based UI**: Disable buttons/controls based on permissions
3. **Audit Logging**: Track user actions by role
4. **Role Management**: Allow role assignment through the UI
5. **Session Management**: Implement proper session handling

## Troubleshooting

### Common Issues

1. **Login Fails**: Check that users exist in Django admin with correct roles
2. **Permission Denied**: Verify role assignments and decorator usage
3. **Frontend Not Showing Role**: Check that user data is being passed correctly
4. **CORS Issues**: Ensure frontend and backend are on compatible domains

### Debug Tips

1. Check browser developer tools for API responses
2. Verify user data in localStorage after login
3. Check Django server logs for permission errors
4. Use the test script to verify basic functionality