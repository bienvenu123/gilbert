import React, { useState, useEffect } from 'react';
import { userService } from '../services';
import './UserList.css';

/**
 * Example component demonstrating how to use the userService
 */
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

  // Form state for creating/updating users
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  /**
   * Fetch all users
   */
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to fetch users: ' + (err.message || 'Unknown error'));
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a new user
   */
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const newUser = await userService.createUser(formData);
      setUsers([...users, newUser]);
      setFormData({ name: '', email: '', phone: '' }); // Reset form
      alert('User created successfully!');
    } catch (err) {
      setError('Failed to create user: ' + (err.message || 'Unknown error'));
      console.error('Error creating user:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update an existing user
   */
  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!editingUser) return;

    setLoading(true);
    setError(null);

    try {
      const updatedUser = await userService.updateUser(editingUser, formData);
      setUsers(users.map(user => user.id === editingUser ? updatedUser : user));
      setEditingUser(null);
      setFormData({ name: '', email: '', phone: '' }); // Reset form
      alert('User updated successfully!');
    } catch (err) {
      setError('Failed to update user: ' + (err.message || 'Unknown error'));
      console.error('Error updating user:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete a user
   */
  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await userService.deleteUser(id);
      setUsers(users.filter(user => user.id !== id));
      alert('User deleted successfully!');
    } catch (err) {
      setError('Failed to delete user: ' + (err.message || 'Unknown error'));
      console.error('Error deleting user:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Start editing a user
   */
  const startEdit = (user) => {
    setEditingUser(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
  };

  /**
   * Cancel editing
   */
  const cancelEdit = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', phone: '' });
  };

  /**
   * Handle form input changes
   */
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="user-list-container">
      <h2>User Management</h2>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* User Form */}
      <div className="user-form-section">
        <h3>{editingUser ? 'Edit User' : 'Create New User'}</h3>
        <form onSubmit={editingUser ? handleUpdateUser : handleCreateUser}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-actions">
            <button type="submit" disabled={loading}>
              {loading ? 'Processing...' : (editingUser ? 'Update User' : 'Create User')}
            </button>
            {editingUser && (
              <button type="button" onClick={cancelEdit} className="cancel-btn">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Users Table */}
      <div className="users-table-section">
        <h3>Users List</h3>
        {loading && !users.length ? (
          <p>Loading users...</p>
        ) : users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone || 'N/A'}</td>
                  <td className="actions">
                    <button
                      onClick={() => startEdit(user)}
                      className="edit-btn"
                      disabled={loading}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="delete-btn"
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default UserList;
