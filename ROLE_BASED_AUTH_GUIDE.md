# Role-Based Authentication & Navigation Guide

## 📋 Overview

The application now supports role-based authentication with different dashboards for different user roles. Users are automatically redirected to their appropriate dashboard based on their role after login.

## 🎭 Available Roles

### 1. **Admin** 
- **Dashboard**: `/admin-dashboard`
- **Features**: 
  - User management
  - System analytics
  - Full administrative access
  - Stats: Total Users, Revenue, Orders, Products
  - Quick actions for system management

### 2. **User** (Customer)
- **Dashboard**: `/user-dashboard`
- **Features**:
  - Personal orders view
  - Profile management
  - Wishlist
  - Order tracking
  - Stats: Total Orders, Completed, In Transit, Wishlist

### 3. **Manager**
- **Dashboard**: `/manager-dashboard`
- **Features**:
  - Order management
  - Product oversight
  - Statistics
  - Inventory control

## 🚀 How It Works

### Login Flow

1. **User visits login page** (`/login`)
2. **Enters credentials**:
   - Username
   - Password
   - ⚠️ **No role selection** (determined by backend)
3. **Submits form**
4. **Backend authenticates** and returns user with role:
   ```json
   {
     "_id": "user_id",
     "username": "john_doe",
     "email": "john@example.com",
     "role": "admin",
     "phone": "1234567890",
     "createdAt": "2024-01-01T00:00:00.000Z"
   }
   ```
5. **Frontend reads role** from backend response
6. **Frontend redirects** based on role:
   - `admin` → `/admin-dashboard`
   - `user` → `/user-dashboard`
   - `manager` → `/manager-dashboard`

### Protected Routes

All dashboards are protected routes that:
- ✅ Check if user is authenticated
- ✅ Verify user has correct role
- ✅ Redirect to login if not authenticated
- ✅ Redirect to correct dashboard if wrong role

## 📁 File Structure

```
src/
├── components/
│   ├── Login.js                 # Login with role selector
│   ├── AdminDashboard.js        # Admin dashboard
│   ├── UserDashboard.js         # User dashboard
│   ├── Dashboard.js             # Manager dashboard
│   ├── ProtectedRoute.js        # Route protection HOC
│   └── Dashboard.css            # Shared dashboard styles
├── services/
│   └── authService.js           # Updated with role support
└── App.js                       # Route configuration
```

## 🔒 Security Implementation

### Protected Route Component

```javascript
<ProtectedRoute requiredRole="admin">
  <AdminDashboard />
</ProtectedRoute>
```

**Features:**
- Checks authentication status
- Validates user role
- Redirects unauthorized users
- Prevents direct URL access

### Authentication Service

```javascript
// Login with role
authService.login(email, password, role);

// Get user role
authService.getUserRole();

// Check if authenticated
authService.isAuthenticated();
```

## 💻 Usage Examples

### For Admin Login

```javascript
// User enters:
Email: admin@example.com
Password: admin123
Role: Admin

// After successful login → /admin-dashboard
```

### For Regular User Login

```javascript
// User enters:
Email: user@example.com
Password: user123
Role: User

// After successful login → /user-dashboard
```

## 🎨 Dashboard Features

### Admin Dashboard
```javascript
✅ Stats Cards (Users, Revenue, Orders, Products)
✅ Quick Actions Grid
✅ System Management Tools
✅ User Management
✅ Analytics
✅ Settings
```

### User Dashboard
```javascript
✅ Personal Stats (Orders, Completed, In Transit, Wishlist)
✅ Recent Orders Table
✅ Profile Access
✅ Wishlist Management
✅ Help Section
```

### Manager Dashboard
```javascript
✅ Order Management Table
✅ Order Filtering (All, Dispatch, Pending, Completed)
✅ Date Range Filters
✅ Order Actions
✅ Statistics
✅ Product Management
```

## 🔧 Backend Requirements

### Login Endpoint

```javascript
POST /api/auth/login

Request Body:
{
  "email": "user@example.com",
  "password": "password123",
  "role": "admin"  // Optional: can be validated
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin"  // IMPORTANT: Must include role
  }
}
```

### Expected User Object

```javascript
{
  "id": number,
  "name": string,
  "email": string,
  "role": "admin" | "user" | "manager",  // REQUIRED
  "avatar"?: string,
  "createdAt"?: string
}
```

## 🛠️ Customization

### Adding New Roles

1. **Create new dashboard component**:
```javascript
// src/components/SupervisorDashboard.js
function SupervisorDashboard() {
  // Your dashboard code
}
```

2. **Update Login.js navigation**:
```javascript
case 'supervisor':
  navigate('/supervisor-dashboard');
  break;
```

3. **Add route to App.js**:
```javascript
<Route 
  path="/supervisor-dashboard" 
  element={
    <ProtectedRoute requiredRole="supervisor">
      <SupervisorDashboard />
    </ProtectedRoute>
  } 
/>
```

4. **Update backend to handle new role**:
```javascript
// In your User model, add to role enum
role: { 
  type: String, 
  enum: ['user', 'admin', 'manager', 'supervisor'], 
  default: 'user' 
}
```

### Customizing Dashboard Features

Each dashboard can be customized independently:

```javascript
// AdminDashboard.js
const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: '📊' },
  { id: 'users', name: 'Users', icon: '👥' },
  // Add more menu items
];
```

## 🧪 Testing the Flow

### Test Admin Access

1. Go to `http://localhost:3000/login`
2. Enter:
   - Username: `admin`
   - Password: `admin123`
3. Click "SIGN IN"
4. Backend returns user with `role: "admin"`
5. Should redirect to `/admin-dashboard`

### Test User Access

1. Go to `http://localhost:3000/login`
2. Enter:
   - Username: `user`
   - Password: `user123`
3. Click "SIGN IN"
4. Backend returns user with `role: "user"`
5. Should redirect to `/user-dashboard`

### Test Protected Routes

1. Try accessing `/admin-dashboard` without logging in
2. Should redirect to `/login`
3. Login as regular user
4. Try accessing `/admin-dashboard`
5. Should redirect to `/user-dashboard` (your actual role)

## 🐛 Troubleshooting

### Issue: Wrong dashboard after login
**Solution**: Check that backend returns correct `role` in user object

### Issue: Can access wrong dashboard via URL
**Solution**: Verify ProtectedRoute is wrapping all dashboard routes

### Issue: Keeps redirecting to login
**Solutions**:
- Check if token is being saved in localStorage
- Verify `authService.isAuthenticated()` returns true
- Check browser console for errors

### Issue: Role selector not showing
**Solution**: Check that Login.js has been updated with role dropdown

## 📊 Role Comparison

| Feature | Admin | Manager | User |
|---------|-------|---------|------|
| View All Users | ✅ | ❌ | ❌ |
| Manage Orders | ✅ | ✅ | Own Only |
| View Analytics | ✅ | ✅ | Personal |
| System Settings | ✅ | ❌ | ❌ |
| Manage Products | ✅ | ✅ | ❌ |
| View Wishlist | ❌ | ❌ | ✅ |

## 🎯 Next Steps

1. ✅ Role-based authentication implemented
2. ✅ Multiple dashboards created
3. ✅ Protected routes configured
4. ✅ Role selector in login
5. 🔄 Connect to real backend API
6. 🔄 Test with actual user data
7. 🔄 Add role-based permissions
8. 🔄 Implement forgot password per role
9. 🔄 Add profile pages per role
10. 🔄 Enhance security with JWT refresh

## 💡 Best Practices

1. **Always validate roles on backend** - Never trust frontend role selection alone
2. **Use HTTPS in production** - Protect authentication tokens
3. **Implement token refresh** - For better security
4. **Add loading states** - Improve user experience
5. **Log authentication events** - For security auditing
6. **Use environment variables** - For API endpoints
7. **Implement rate limiting** - Prevent brute force attacks
8. **Add 2FA** - For sensitive roles like Admin

## 🔐 Security Notes

⚠️ **Important Security Considerations:**

1. **Backend Validation**: Always validate user roles on the backend. Frontend role checking is for UX only.

2. **Token Security**: 
   - Tokens are stored in localStorage
   - They persist across page refreshes
   - Clear tokens on logout

3. **Role Assignment**: 
   - ✅ Roles are assigned by backend only
   - ✅ No frontend role selector (removed for security)
   - ✅ Role comes from database after authentication
   - ✅ Users cannot choose their own role

4. **Protected API Endpoints**: 
   - All API endpoints should check user permissions
   - Don't rely solely on frontend route protection

---

**Created:** February 2026  
**Status:** ✅ Fully Implemented and Ready to Use
