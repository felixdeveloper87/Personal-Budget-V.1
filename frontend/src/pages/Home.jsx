import React from 'react';
import { useAuth } from '../context/AuthContext';
import LandingPage from '../components/LandingPage';
import Dashboard from '../components/Dashboards/Dashboard';

export default function Home() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Dashboard /> : <LandingPage />;
}