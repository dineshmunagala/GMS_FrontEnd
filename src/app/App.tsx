import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import AdminDashboard from './components/AdminDashboard';
import InventoryManagerDashboard from './components/InventoryManagerDashboard';
import HRManagerDashboard from './components/HRManagerDashboard';
import ServiceAdvisorDashboard from './components/ServiceAdvisorDashboard';
import MechanicDashboard from './components/MechanicDashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'superadmin' | 'admin' | 'inventory-manager' | 'hr-manager' | 'service-advisor' | 'mechanic' | null>(null);
  const [signupData, setSignupData] = useState<{username: string; password: string; role: 'superadmin' | 'admin' | 'inventory-manager' | 'hr-manager' | 'service-advisor' | 'mechanic'} | null>(null);

  const handleSignup = (data: {username: string; password: string; role: 'superadmin' | 'admin' | 'inventory-manager' | 'hr-manager' | 'service-advisor' | 'mechanic'}) => {
    console.log('Signup data received:', data);
    // Store signup data temporarily
    setSignupData(data);
    // Redirect to login with pre-filled credentials
    setCurrentScreen('login');
  };

  const handleLogin = (role: 'superadmin' | 'admin' | 'inventory-manager' | 'hr-manager' | 'service-advisor' | 'mechanic' = 'superadmin') => {
    // If we have signup data, use that role instead
    const loginRole = signupData ? signupData.role : role;
    setIsAuthenticated(true);
    setUserRole(loginRole);
    setCurrentScreen('dashboard');
    // Clear signup data after successful login
    setSignupData(null);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setSignupData(null);
    setCurrentScreen('login');
  };

  return (
    <div className="size-full">
      {!isAuthenticated ? (
        currentScreen === 'login' ? (
          <LoginScreen 
            onSwitchToSignup={() => setCurrentScreen('signup')}
            onLogin={handleLogin}
            prefilledUsername={signupData?.username || ''}
            prefilledPassword={signupData?.password || ''}
            prefilledRole={signupData?.role || 'superadmin'}
          />
        ) : (
          <SignupScreen 
            onSwitchToLogin={() => setCurrentScreen('login')}
            onSignup={handleSignup}
          />
        )
      ) : userRole === 'inventory-manager' ? (
        <InventoryManagerDashboard onLogout={handleLogout} />
      ) : userRole === 'admin' ? (
        <AdminDashboard onLogout={handleLogout} />
      ) : userRole === 'hr-manager' ? (
        <HRManagerDashboard onLogout={handleLogout} />
      ) : userRole === 'service-advisor' ? (
        <ServiceAdvisorDashboard onLogout={handleLogout} />
      ) : userRole === 'mechanic' ? (
        <MechanicDashboard onLogout={handleLogout} />
      ) : (
        <SuperAdminDashboard onLogout={handleLogout} />
      )}
    </div>
  );
}