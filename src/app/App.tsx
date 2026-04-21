import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Dashboard } from './components/Dashboard';
import { Employees } from './components/Employees';
import { EmployeeProfile } from './components/EmployeeProfile';
import { PerformanceSystem } from './components/PerformanceSystem';
import { Attendance } from './components/Attendance';
import { Recruitment } from './components/Recruitment';
import { Payroll } from './components/Payroll';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { CorporateDashboard } from './components/CorporateDashboard';

type Page = 'home' | 'login' | 'register' | 'dashboard' | 'employees' | 'employee-profile' | 'performance' | 'attendance' | 'recruitment' | 'payroll' | 'analytics' | 'settings' | 'corporate-dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('corporate-dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null);

  // Start in dark mode by default
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const handleViewEmployeeProfile = (employeeId: number) => {
    setSelectedEmployeeId(employeeId);
    setCurrentPage('employee-profile');
  };

  const handleBackToEmployees = () => {
    setCurrentPage('employees');
    setSelectedEmployeeId(null);
  };

  // Landing Page
  if (currentPage === 'home' && !isAuthenticated) {
    return (
      <LandingPage
        onGetStarted={() => setCurrentPage('register')}
        onSignIn={() => setCurrentPage('login')}
        onSwitchToCorporate={() => setCurrentPage('corporate-dashboard')}
      />
    );
  }

  // Auth Pages
  if (currentPage === 'register') {
    return (
      <Register
        onRegister={handleRegister}
        onSwitchToLogin={() => setCurrentPage('login')}
      />
    );
  }
  
  if (currentPage === 'login') {
    return (
      <Login
        onLogin={handleLogin}
        onSwitchToRegister={() => setCurrentPage('register')}
      />
    );
  }


  // Corporate Dashboard (standalone)
  if (currentPage === 'corporate-dashboard') {
    return (
      <CorporateDashboard 
        onSwitchToPerformix={() => setCurrentPage('home')} 
        onNavigate={handleNavigate}
      />
    );
  }

  // Authenticated Pages
  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {currentPage === 'dashboard' && <Dashboard />}
      {currentPage === 'employees' && <Employees onViewProfile={handleViewEmployeeProfile} />}
      {currentPage === 'employee-profile' && selectedEmployeeId && (
        <EmployeeProfile employeeId={selectedEmployeeId} onBack={handleBackToEmployees} />
      )}
      {currentPage === 'performance' && <PerformanceSystem />}
      {currentPage === 'attendance' && <Attendance />}
      {currentPage === 'recruitment' && <Recruitment />}
      {currentPage === 'payroll' && <Payroll />}
      {currentPage === 'analytics' && <Analytics />}
      {currentPage === 'settings' && <Settings />}
    </Layout>
  );
}