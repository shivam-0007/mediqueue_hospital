import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('staffToken');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decodedToken = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    if (decodedToken.exp < currentTime) {
      console.warn("Session expired. Logging out.");
      localStorage.removeItem('staffToken');
      localStorage.removeItem('staffUser');
      return <Navigate to="/login" replace />;
    }

  } catch (error) {
    localStorage.removeItem('staffToken');
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
