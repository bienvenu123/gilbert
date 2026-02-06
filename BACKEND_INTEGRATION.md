# Backend Integration - Configuration Guide

## ✅ Fixed Issues

### 1. Login Endpoint 404 Error - RESOLVED

**Problem:** Frontend was calling `/api/auth/login` but backend has `/api/users/login`

**Solution:** Updated `authService.js` to use the correct endpoint.

### 2. Field Mismatch - RESOLVED

**Problem:** Frontend was sending `email`, backend expects `username`

**Solution:** Updated Login component to use `username` instead of `email`.

## 🔧 Current Backend Configuration

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoint
```
POST /api/users/login

Request Body:
{
  "username": "your_username",
  "password": "your_password"
}

Response:
{
  "_id": "user_id",
  "username": "your_username",
  "email": "user@example.com",
  "role": "admin",
  "phone": "1234567890",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### User Endpoints

#### Create User
```
POST /api/users/
Body: { username, password, email, role, phone }
```

#### Get All Users (Paginated)
```
GET /api/users?page=1&limit=20&q=search&role=admin

Response:
{
  "items": [...],
  "page": 1,
  "limit": 20,
  "total": 100,
  "pages": 5
}
```

#### Get User By ID
```
GET /api/users/:id
```

#### Update User
```
PUT /api/users/:id
PATCH /api/users/:id
Body: { username?, password?, email?, role?, phone? }
```

#### Delete User
```
DELETE /api/users/:id
```

## 🚀 How to Test

### 1. Start Backend Server
```bash
cd backend
npm start
# Server should be running on http://localhost:5000
```

### 2. Start Frontend
```bash
cd frontend
npm start
# App should open on http://localhost:3000
```

### 3. Test Login

#### Option A: Create a test user first (using Postman/Thunder Client)
```bash
POST http://localhost:5000/api/users
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123",
  "email": "admin@example.com",
  "role": "admin",
  "phone": "1234567890"
}
```

#### Option B: Use existing users from your database

#### Then login:
1. Go to `http://localhost:3000/login`
2. Enter:
   - **Username**: admin
   - **Password**: admin123
3. Click "SIGN IN"
4. Backend returns user with role
5. Should redirect to `/admin-dashboard` automatically based on role

## 📋 Test Credentials Examples

**Note:** Role is automatically determined from the database. Users cannot select their role during login.

### Admin User
```
Username: admin
Password: admin123
(Role in DB: admin) → Redirects to /admin-dashboard
```

### Regular User
```
Username: john
Password: john123
(Role in DB: user) → Redirects to /user-dashboard
```

### Manager
```
Username: manager
Password: manager123
(Role in DB: manager) → Redirects to /manager-dashboard
```

## 🔍 Debugging

### Check if backend is running:
```bash
curl http://localhost:5000/health
# Should return: {"ok": true}
```

### Check MongoDB connection:
- Make sure MongoDB is running
- Check `MONGO_URI` in your `.env` file

### Test login endpoint directly:
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Common Issues:

1. **404 Error on login**
   - ✅ Fixed: Endpoint updated to `/users/login`

2. **CORS Error**
   - Backend has `cors()` middleware enabled ✅
   - Frontend is on port 3000, backend on 5000 ✅

3. **MongoDB Connection Error**
   - Check if MongoDB is running: `mongod --version`
   - Verify connection string in backend `.env`

4. **Invalid credentials**
   - Verify user exists in database
   - Check password is correct
   - Username is case-sensitive

## 📊 Frontend-Backend Data Flow

```
Login Page (Frontend)
    ↓
  username, password, role
    ↓
authService.login()
    ↓
POST /api/users/login
    ↓
Backend validates credentials
    ↓
Returns user object (no password)
    ↓
Frontend stores user in localStorage
    ↓
Redirects to role-based dashboard
```

## 🔒 Security Notes

**Current Implementation:**
- ✅ Password hashing (bcrypt in backend)
- ✅ Password excluded from responses
- ✅ CORS enabled
- ⚠️ No JWT tokens yet (simple session)
- ⚠️ No token refresh
- ⚠️ No password strength validation

**Recommended Enhancements:**
1. Add JWT token generation in backend
2. Implement token refresh mechanism
3. Add password strength requirements
4. Add rate limiting for login attempts
5. Add 2FA for admin roles

## 📝 Backend User Model

```javascript
{
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['user', 'admin', 'manager'], default: 'user' },
  phone: { type: String },
  createdAt: Date,
  updatedAt: Date
}
```

## 🎯 Next Steps

1. ✅ Login endpoint fixed
2. ✅ Username field updated
3. ✅ Role-based navigation working
4. 🔄 Test with real backend
5. 🔄 Create test users
6. 🔄 Verify all CRUD operations
7. 🔄 Add JWT token support
8. 🔄 Enhance error messages

## 💡 Tips

- Use browser DevTools Network tab to inspect API calls
- Check Console for error messages
- Verify localStorage has user data after login
- Use MongoDB Compass to view/edit users directly
- Test all user roles (admin, user, manager)

## 📞 Support

If you encounter issues:
1. Check browser console for errors
2. Check backend terminal for logs
3. Verify MongoDB is running
4. Test endpoints with Postman/Thunder Client
5. Check this documentation for common issues

---

**Status:** ✅ Ready for testing with backend  
**Last Updated:** February 2026
