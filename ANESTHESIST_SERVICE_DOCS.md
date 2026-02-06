# Anesthesist Service Documentation

## 📋 Overview

The `anesthesistService` provides a complete interface to interact with the Anesthesist API endpoints in your backend.

## 🚀 Installation

The service is already set up and ready to use. It's exported from the services index file.

## 📁 Files Created

```
src/
├── services/
│   ├── anesthesistService.js   # Service file
│   └── index.js                 # Updated with export
└── components/
    ├── AnesthesistList.js       # Example component
    └── AnesthesistList.css      # Styling
```

## 🔧 API Methods

### 1. Create Anesthesist
```javascript
import { anesthesistService } from '../services';

const newAnesthesist = await anesthesistService.createAnesthesist({
  name: 'Dr. John Smith',
  email: 'john.smith@hospital.com',
  phone: '1234567890',
  specialization: 'Cardiac Anesthesia',
  licenseNumber: 'ANE-2024-001'
});
```

### 2. Get All Anesthesists
```javascript
// Get all
const anesthesists = await anesthesistService.getAnesthesists();

// With pagination
const paginated = await anesthesistService.getAnesthesists({
  page: 1,
  limit: 20,
  q: 'search term'
});
```

### 3. Get Anesthesist by ID
```javascript
const anesthesist = await anesthesistService.getAnesthesistById('60d5ec49f1b2c72d5c8e4a1b');
```

### 4. Update Anesthesist (Full Update)
```javascript
const updated = await anesthesistService.updateAnesthesist('60d5ec49f1b2c72d5c8e4a1b', {
  name: 'Dr. John Smith',
  email: 'john.updated@hospital.com',
  phone: '9876543210',
  specialization: 'Pediatric Anesthesia',
  licenseNumber: 'ANE-2024-001'
});
```

### 5. Patch Anesthesist (Partial Update)
```javascript
const patched = await anesthesistService.patchAnesthesist('60d5ec49f1b2c72d5c8e4a1b', {
  phone: '9876543210'  // Only update phone
});
```

### 6. Delete Anesthesist
```javascript
await anesthesistService.deleteAnesthesist('60d5ec49f1b2c72d5c8e4a1b');
```

## 💻 Usage in Components

### Basic Usage Example

```javascript
import React, { useState, useEffect } from 'react';
import { anesthesistService } from '../services';

function MyComponent() {
  const [anesthesists, setAnesthesists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnesthesists();
  }, []);

  const fetchAnesthesists = async () => {
    setLoading(true);
    try {
      const data = await anesthesistService.getAnesthesists();
      setAnesthesists(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData) => {
    try {
      const newAnesthesist = await anesthesistService.createAnesthesist(formData);
      setAnesthesists([...anesthesists, newAnesthesist]);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await anesthesistService.deleteAnesthesist(id);
      setAnesthesists(anesthesists.filter(a => a.id !== id));
    } catch (err) {
      console.error('Error:', err);
    }
  };

  // ... rest of component
}
```

## 🎯 Complete Example Component

A complete working example is available in `src/components/AnesthesistList.js`. It demonstrates:

✅ Fetching all anesthesists  
✅ Creating new anesthesists  
✅ Updating existing anesthesists  
✅ Deleting anesthesists  
✅ Error handling  
✅ Loading states  
✅ Form management  

### To Use the Example Component:

1. **Import it in your routing**:
```javascript
// In App.js
import AnesthesistList from './components/AnesthesistList';

// Add route
<Route path="/anesthesists" element={<AnesthesistList />} />
```

2. **Or use it in dashboard**:
```javascript
import AnesthesistList from './components/AnesthesistList';

function Dashboard() {
  return (
    <div>
      <AnesthesistList />
    </div>
  );
}
```

## 🔒 Authentication

All API calls automatically include the authentication token from localStorage (handled by the `api.js` interceptor).

## ⚠️ Error Handling

All methods throw errors that should be caught:

```javascript
try {
  const anesthesist = await anesthesistService.getAnesthesistById(id);
  // Handle success
} catch (error) {
  // error.message contains the error message
  // error can be an object with more details from backend
  console.error('Error:', error);
}
```

## 📊 Backend Response Format

### Create/Update/Get Single Response:
```javascript
{
  "_id": "60d5ec49f1b2c72d5c8e4a1b",
  "name": "Dr. John Smith",
  "email": "john.smith@hospital.com",
  "phone": "1234567890",
  "specialization": "Cardiac Anesthesia",
  "licenseNumber": "ANE-2024-001",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Get All Response (Paginated):
```javascript
{
  "items": [...],     // Array of anesthesists
  "page": 1,          // Current page
  "limit": 20,        // Items per page
  "total": 100,       // Total count
  "pages": 5          // Total pages
}
```

### Delete Response:
```javascript
{
  "message": "Anesthesist deleted"
}
```

## 🧪 Testing

### Test Create:
```javascript
const testCreate = async () => {
  try {
    const result = await anesthesistService.createAnesthesist({
      name: 'Test Doctor',
      email: 'test@example.com',
      phone: '1234567890',
      specialization: 'General Anesthesia',
      licenseNumber: 'TEST-001'
    });
    console.log('Created:', result);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### Test Fetch All:
```javascript
const testFetchAll = async () => {
  try {
    const result = await anesthesistService.getAnesthesists();
    console.log('Anesthesists:', result);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

## 🎨 Customization

### Add Custom Methods

You can extend the service with custom methods:

```javascript
// In anesthesistService.js
const anesthesistService = {
  // ... existing methods

  /**
   * Search anesthesists by specialization
   */
  searchBySpecialization: async (specialization) => {
    try {
      const response = await api.get('/anesthesists', {
        params: { specialization }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  /**
   * Get available anesthesists
   */
  getAvailableAnesthesists: async () => {
    try {
      const response = await api.get('/anesthesists/available');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
```

## 🔗 Integration with Dashboard

To add to your dashboard menu:

```javascript
// In Dashboard.js
const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: '📊' },
  { id: 'anesthesists', name: 'Anesthesists', icon: '👨‍⚕️' },  // Add this
  { id: 'order', name: 'Order', icon: '🛒' },
  // ... other items
];
```

## 📝 Additional Services

You can create similar services for other entities:

- Patient Service (`patientService.js`)
- Surgeon Service (`surgeonService.js`)
- Insurance Service (`insuranceService.js`)

Just follow the same pattern as `anesthesistService.js`!

## 🐛 Troubleshooting

### 404 Error
- Verify backend is running on correct port
- Check `REACT_APP_API_URL` in `.env`
- Confirm endpoint is `/api/anesthesists`

### CORS Error
- Ensure backend has CORS enabled
- Check backend accepts requests from `http://localhost:3000`

### Authentication Error (401)
- Verify user is logged in
- Check token exists in localStorage
- Confirm backend validates token correctly

## 📚 Related Documentation

- [API Integration Guide](./API_INTEGRATION_GUIDE.md)
- [Backend Integration](./BACKEND_INTEGRATION.md)
- [User Service](./src/services/README.md)

---

**Created:** February 2026  
**Status:** ✅ Ready to use  
**Example Component:** `src/components/AnesthesistList.js`
