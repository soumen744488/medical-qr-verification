import api from './api';
import { jwtDecode } from 'jwt-decode';

// Login API call
export const login = (email, password) => {
  return api.post('/api/auth/login', { email, password });
};

// Register API call
export const register = (companyName, email, licenseNo, password) => {
  return api.post('/api/auth/register', {
    name: companyName,
    email,
    license_no: licenseNo,
    password,
  });
};

// Store JWT token
export const setToken = (token) => {
  localStorage.setItem('jwt_token', token);
};

// Get stored JWT token
export const getToken = () => {
  return localStorage.getItem('jwt_token');
};

// Logout
export const logout = () => {
  localStorage.removeItem('jwt_token');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;

  try {
    const decoded = jwtDecode(token);
    return decoded.exp * 1000 > Date.now();
  } catch (e) {
    return false;
  }
};

// Get current user info from JWT
export const getCurrentUser = () => {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch (e) {
    return null;
  }
};
