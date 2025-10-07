
import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

export default function DashboardLayout() {
  return (
    <>
      <Navbar />
      <div > 
        <Outlet /> 
      </div>
    </>
  );
}
