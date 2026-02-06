# API Services Documentation

This directory contains all the API service files for consuming backend APIs.

## Files Overview

### 1. `api.js`
Base axios configuration with:
- Default base URL configuration
- Request/Response interceptors
- Automatic token injection
- Global error handling

### 2. `userService.js`
User management API calls:
- `createUser(userData)` - Create a new user
- `getUsers(params)` - Get all users with optional query params
- `getUserById(id)` - Get a single user by ID
- `updateUser(id, userData)` - Full update (PUT)
- `patchUser(id, userData)` - Partial update (PATCH)
- `deleteUser(id)` - Delete a user

### 3. `authService.js`
Authentication related API calls:
- `login(email, password)` - Login user
- `register(userData)` - Register new user
- `logout()` - Logout user
- `getCurrentUser()` - Get current user from localStorage
- `isAuthenticated()` - Check if user is authenticated
- `getToken()` - Get authentication token

## Usage Examples

### Importing Services

```javascript
// Import individual services
import userService from './services/userService';
import authService from './services/authService';

// Or import from index
import { userService, authService } from './services';
```

### Using User Service

```javascript
// In your component
import { userService } from '../services';

// Get all users
const users = await userService.getUsers();

// Get users with pagination
const users = await userService.getUsers({ page: 1, limit: 10 });

// Get single user
const user = await userService.getUserById(123);

// Create user
const newUser = await userService.createUser({
  name: 'John Doe',
  email: 'john@example.com',
  phone: '1234567890'
});

// Update user (full)
const updated = await userService.updateUser(123, {
  name: 'John Updated',
  email: 'john.updated@example.com'
});

// Update user (partial)
const patched = await userService.patchUser(123, {
  phone: '9876543210'
});

// Delete user
await userService.deleteUser(123);
```

### Using Auth Service

```javascript
import { authService } from '../services';

// Login
const { token, user } = await authService.login(
  'user@example.com',
  'password123'
);

// Register
const { token, user } = await authService.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123'
});

// Check if authenticated
if (authService.isAuthenticated()) {
  // User is logged in
}

// Get current user
const currentUser = authService.getCurrentUser();

// Logout
authService.logout();
```

### Error Handling

All service methods throw errors that need to be caught:

```javascript
try {
  const users = await userService.getUsers();
  // Handle success
} catch (error) {
  // Handle error
  console.error('Error fetching users:', error);
}
```

### Using in React Components with Hooks

```javascript
import React, { useState, useEffect } from 'react';
import { userService } from '../services';

function UserComponent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const data = await userService.getUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Rest of component...
}
```

## Configuration

### Setting API Base URL

Create a `.env` file in the root of your project:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

The default URL is `http://localhost:5000/api` if not specified.

### Authentication Token

The API automatically:
1. Stores the token in localStorage when you login
2. Adds the token to all subsequent requests
3. Redirects to login page if token is invalid (401 error)

## Error Handling

The API handles these error scenarios automatically:
- **401 Unauthorized**: Redirects to login page
- **403 Forbidden**: Logs error to console
- **404 Not Found**: Logs error to console
- **500 Server Error**: Logs error to console

You can customize error handling in `api.js` response interceptor.

## Adding New Services

To add a new service (e.g., for products):

1. Create `productService.js`:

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
  
  // Add more methods...
};

export default productService;
```

2. Export from `index.js`:

```javascript
export { default as productService } from './productService';
```

3. Use in components:

```javascript
import { productService } from '../services';
```

## Best Practices

1. Always use try-catch blocks when calling services
2. Show loading states while requests are in progress
3. Display user-friendly error messages
4. Keep sensitive data (tokens) in localStorage, not in state
5. Clear tokens on logout
6. Use environment variables for API URLs
7. Handle network errors gracefully
