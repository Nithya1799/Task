# Task Management System Setup Instructions

## Overview
This is a role-based task management system with Manager and Intern user roles using Django backend and React frontend.

## Prerequisites
- Python 3.8+
- Node.js and npm
- Django installed
- React development environment

## Setup Instructions

### 1. Backend Setup (Django)

#### Navigate to Django project directory:
```bash
cd core
```

#### Install Python dependencies:
```bash
pip install django djangorestframework django-cors-headers
```

#### Create and run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

#### Create test users:
```bash
python manage.py create_test_users
```

This will create the following test users:
- **Manager**: username: `manager1`, password: `1234`
- **Intern**: username: `intern1`, password: `1234`
- **Admin**: username: `admin`, password: `1234`

#### Start Django development server:
```bash
python manage.py runserver
```

The backend will be available at `http://127.0.0.1:8000`

### 2. Frontend Setup (React)

#### Navigate to React project directory:
```bash
cd frontend
```

#### Install dependencies:
```bash
npm install
```

#### Start React development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3001`

## Test Users and Roles

### Manager User (`manager1` / `1234`)
**Capabilities:**
- ✅ Create projects
- ✅ View only their own projects
- ✅ Delete projects they created
- ✅ Create tasks
- ✅ Assign tasks to specific interns
- ✅ View all projects they've created

### Intern User (`intern1` / `1234`)
**Capabilities:**
- ✅ View only projects assigned to them
- ✅ View only tasks assigned to them
- ✅ Update task status (Pending → Completed)
- ❌ Cannot create projects
- ❌ Cannot create tasks

### Admin User (`admin` / `1234`)
**Capabilities:**
- ✅ All Manager capabilities
- ✅ View all projects
- ✅ View all tasks
- ✅ Access Django admin panel

## Application Features

### Manager Dashboard
1. **Login as Manager** using `manager1` / `1234`
2. **Create Projects**: Add new projects with name and description
3. **Create Tasks**: Create tasks and assign them to specific interns
4. **Project Management**: View and manage only projects they created

### Intern Dashboard
1. **Login as Intern** using `intern1` / `1234`
2. **View Assigned Tasks**: See only tasks assigned to them
3. **Update Status**: Change task status from Pending to Completed
4. **Task Information**: View task details, project association, and current status

### Role-Based Access Control
- **Authentication**: Session-based with CSRF protection
- **Authorization**: Backend decorators enforce role permissions
- **Frontend**: UI adapts based on user role
- **API Protection**: All endpoints require authentication and proper role

## Troubleshooting

### Common Issues:

1. **"Invalid Credentials" Error**:
   - Make sure you've run `python manage.py create_test_users`
   - Verify you're using the correct credentials: `manager1` / `1234`

2. **CORS Issues**:
   - Django CORS headers are configured in `core/settings.py`
   - Make sure frontend is running on `localhost:3001`

3. **CSRF Token Errors**:
   - Frontend automatically includes CSRF tokens
   - Make sure Django session is working properly

4. **Database Issues**:
   - Run migrations: `python manage.py migrate`
   - Create test users: `python manage.py create_test_users`

### Django Admin Access
- URL: `http://127.0.0.1:8000/admin/`
- Login with: `admin` / `1234`
- Can view and manage all users, projects, and tasks

## API Endpoints

### Authentication
- `POST /api/login/` - User login (returns user info + role)

### Protected Endpoints
- `GET /api/dashboard/` - Dashboard data (all roles)
- `GET /api/projects/` - List projects (role-filtered)
- `POST /api/projects/` - Create project (admin, manager only)
- `GET /api/tasks/` - List tasks (role-filtered)
- `POST /api/tasks/` - Create task (admin, manager only)
- `PATCH /api/tasks/{id}/` - Update task status (interns can update assigned tasks)
- `POST /api/chatbot/` - Chatbot interaction (all roles)

## Security Features
- ✅ Session-based authentication
- ✅ CSRF protection on all POST/PATCH requests
- ✅ Role-based access control
- ✅ Permission validation on all endpoints
- ✅ Secure password hashing

## Development Notes
- Backend: Django REST Framework with custom User model
- Frontend: React with role-based UI components
- Authentication: Django sessions (not JWT)
- Database: SQLite (default) or PostgreSQL
- CORS: Enabled for localhost:3001

## Next Steps
1. Run the setup commands above
2. Start both Django and React servers
3. Test login with the provided test users
4. Explore the role-specific dashboards
5. Test task creation and assignment
6. Test task status updates

For any issues, check the browser console and Django server logs for error details.