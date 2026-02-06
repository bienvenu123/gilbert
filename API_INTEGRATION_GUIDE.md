# API Integration Guide

## 📋 Overview

This React application has been set up with a complete API service layer to consume backend APIs. The services are organized, reusable, and follow best practices.

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Login.js              # Login page with auth integration
│   ├── Dashboard.js          # Dashboard with logout functionality
│   └── UserList.js           # Example component using userService
├── services/
│   ├── api.js                # Base axios configuration
│   ├── authService.js        # Authentication API calls
│   ├── userService.js        # User CRUD operations
│   ├── index.js              # Service exports
│   └── README.md             # Detailed service documentation
└── App.js                    # Router configuration
```

## 🚀 Features Implemented

### 1. **Routing System**
- `/login` - Login page
- `/dashboard` - Dashboard (protected route)
- `/` - Redirects to `/login`

### 2. **Authentication Service** (`authService.js`)
- ✅ Login with email/password
- ✅ Register new users
- ✅ Logout functionality
- ✅ Token management (localStorage)
- ✅ Check authentication status
- ✅ Get current user

### 3. **User Service** (`userService.js`)
Matches your backend routes:
- ✅ `POST /users` - Create user
- ✅ `GET /users` - Get all users
- ✅ `GET /users/:id` - Get user by ID
- ✅ `PUT /users/:id` - Update user (full)
- ✅ `PATCH /users/:id` - Update user (partial)
- ✅ `DELETE /users/:id` - Delete user

### 4. **API Configuration** (`api.js`)
- ✅ Axios instance with base URL
- ✅ Request interceptor (adds auth token automatically)
- ✅ Response interceptor (handles errors globally)
- ✅ Automatic 401 redirect to login
- ✅ Error handling for 403, 404, 500

## 📝 Configuration

### Set Backend API URL

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Default:** `http://localhost:5000/api` (if not specified)

## 💻 Usage Examples

### Login Component (Already Integrated)

```javascript
import { authService } from '../services';

const handleLogin = async (email, password) => {
  try {
    await authService.login(email, password);
    navigate('/dashboard');
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

### Dashboard Logout (Already Integrated)

```javascript
import { authService } from '../services';

const handleLogout = () => {
  authService.logout(); // Clears tokens and redirects
};
```

### Using User Service

```javascript
import { userService } from '../services';

// Get all users
const fetchUsers = async () => {
  try {
    const users = await userService.getUsers();
    setUsers(users);
  } catch (error) {
    console.error('Error:', error);
  }
};

// Create user
const createUser = async (userData) => {
  try {
    const newUser = await userService.createUser({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890'
    });
    console.log('Created:', newUser);
  } catch (error) {
    console.error('Error:', error);
  }
};

// Update user
const updateUser = async (id) => {
  try {
    const updated = await userService.updateUser(id, {
      name: 'John Updated'
    });
    console.log('Updated:', updated);
  } catch (error) {
    console.error('Error:', error);
  }
};

// Delete user
const deleteUser = async (id) => {
  try {
    await userService.deleteUser(id);
    console.log('Deleted successfully');
  } catch (error) {
    console.error('Error:', error);
  }
};
```

## 🔒 Authentication Flow

1. **Login:**
   - User enters credentials on `/login`
   - `authService.login()` called
   - Token stored in localStorage
   - Redirect to `/dashboard`

2. **Authenticated Requests:**
   - All API calls automatically include auth token
   - Token added via request interceptor

3. **Logout:**
   - Click logout in dashboard
   - `authService.logout()` called
   - Tokens cleared from localStorage
   - Redirect to `/login`

4. **Token Expiration:**
   - If API returns 401
   - User automatically redirected to `/login`
   - Tokens cleared

## 📦 Backend API Expected Format

Your backend should return responses in this format:

### Login Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### User Response (Single)
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Users Response (Array)
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com"
  }
]
```

### Error Response
```json
{
  "error": "Error message",
  "message": "Detailed error description"
}
```

## 🛠️ Adding New Services

To add a service for other resources (e.g., products, orders):

1. **Create service file:** `src/services/productService.js`

```javascript
import api from './api';

const productService = {
  getProducts: async (params) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  createProduct: async (productData) => {
    try {
      const response = await api.post('/products', productData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  // Add more methods...
};

export default productService;
```

2. **Export from index:** `src/services/index.js`

```javascript
export { default as productService } from './productService';
```

3. **Use in components:**

```javascript
import { productService } from '../services';

const products = await productService.getProducts();
```

## 🎨 Example Component

See `src/components/UserList.js` for a complete example showing:
- ✅ Fetching data
- ✅ Creating records
- ✅ Updating records
- ✅ Deleting records
- ✅ Loading states
- ✅ Error handling
- ✅ Form management

## 📱 Testing the Integration

### 1. Start Backend Server
```bash
# Make sure your backend is running on port 5000
# Or update REACT_APP_API_URL in .env
```

### 2. Start Frontend
```bash
npm start
```

### 3. Test Flow
1. Go to `http://localhost:3000/login`
2. Enter credentials and login
3. Should redirect to dashboard
4. Click user avatar dropdown
5. Click logout
6. Should redirect back to login

## 🔧 Backend Routes Required

Your Express backend should have these routes:

```javascript
// Auth routes
POST   /api/auth/login       // Login
POST   /api/auth/register    // Register

// User routes (already have these)
POST   /api/users            // Create user
GET    /api/users            // Get all users
GET    /api/users/:id        // Get user by ID
PUT    /api/users/:id        // Update user
PATCH  /api/users/:id        // Partial update
DELETE /api/users/:id        // Delete user
```

## 🐛 Troubleshooting

### CORS Issues
If you get CORS errors, add this to your Express backend:

```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### 401 Unauthorized
- Check if backend is sending token in response
- Verify token format is: `Bearer <token>`
- Check if backend validates token correctly

### Network Errors
- Verify backend is running
- Check REACT_APP_API_URL matches backend URL
- Ensure no firewall blocking requests

## 📚 Additional Resources

- **Service Documentation:** See `src/services/README.md`
- **Axios Documentation:** https://axios-http.com/
- **React Router:** https://reactrouter.com/

## 🎯 Next Steps

1. ✅ Services created and integrated
2. ✅ Login page uses authService
3. ✅ Dashboard has logout functionality
4. ✅ Example UserList component created
5. 🔄 Connect to your actual backend
6. 🔄 Test all CRUD operations
7. 🔄 Add protected route wrapper
8. 🔄 Add more features as needed

## 💡 Best Practices

1. **Always use try-catch** when calling services
2. **Show loading states** during API calls
3. **Display user-friendly error messages**
4. **Keep tokens in localStorage**, not in state
5. **Clear tokens on logout**
6. **Use environment variables** for API URLs
7. **Handle network errors gracefully**
8. **Validate data before sending** to API

---

**Created:** February 2026  
**Status:** ✅ Ready for backend integration
