import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import AppLayout from '../layout/AppLayout';

function ProtectedRoute() {
    const isAuthenticated = true;
    const loading = false;
  
    if (loading) {
      return <div className='flex items-center justify-center h-screen'>Loading...</div>;
    }
  
  return isAuthenticated ? (<AppLayout > <Outlet/> </AppLayout>) : (<Navigate to="/signin" replace />);
}

export default ProtectedRoute