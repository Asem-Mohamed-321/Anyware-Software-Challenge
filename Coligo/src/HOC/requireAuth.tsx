import React from 'react';
import { Navigate } from 'react-router-dom';

const requireAuth = (WrappedComponent: React.ComponentType) => {
  const AuthComponent = () => {
    const token = localStorage.getItem('token');

    if (!token) {
      return <Navigate to="/" replace />;
    }

    return <WrappedComponent />;
  };

  return AuthComponent;
};

export default requireAuth;