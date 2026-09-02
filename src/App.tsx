import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import LoginPage from './pages/LoginPage';
import ManagementDashboard from './pages/ManagementDashboard';
import MrDashboard from './pages/MrDashboard';
import AsmDashboard from './pages/AsmDashboard';
import RsmDashboard from './pages/RsmDashboard';
import HrAccountsDashboard from './pages/HrAccountsDashboard';
import HrEmployeePage from './pages/HrEmployeePage';
import AttendanceFieldPage from './pages/AttendanceFieldPage';
import DprManagementPage from './pages/DprManagementPage';
import DoctorCrmPage from './pages/DoctorCrmPage';
import ChemistCrmPage from './pages/ChemistCrmPage';
import StockistPortalPage from './pages/StockistPortalPage';
import SalesAnalyticsPage from './pages/SalesAnalyticsPage';
import TargetIncentivePage from './pages/TargetIncentivePage';
import ExpenseManagementPage from './pages/ExpenseManagementPage';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import MobileNav from './components/layout/MobileNav';
import RoleSwitcherBar from './components/layout/RoleSwitcherBar';

const AppContent: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderDashboardByRole = () => {
    switch (user?.role) {
      case 'mr':
        return <MrDashboard onNavigate={handleNavigate} />;
      case 'asm':
        return <AsmDashboard onNavigate={handleNavigate} />;
      case 'rsm':
        return <RsmDashboard onNavigate={handleNavigate} />;
      case 'stockist':
        return <StockistPortalPage />;
      case 'hr':
        return <HrAccountsDashboard onNavigate={handleNavigate} />;
      case 'admin':
      default:
        return <ManagementDashboard />;
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return renderDashboardByRole();
      case 'hr':
        return <HrEmployeePage />;
      case 'attendance':
        return <AttendanceFieldPage />;
      case 'doctors':
        return <DoctorCrmPage />;
      case 'chemists':
        return <ChemistCrmPage />;
      case 'stockists':
        return <StockistPortalPage />;
      case 'dpr':
        return <DprManagementPage />;
      case 'targets':
        return <TargetIncentivePage />;
      case 'expenses':
        return <ExpenseManagementPage />;
      case 'sales-analytics':
        return <SalesAnalyticsPage />;
      default:
        return <ManagementDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Role Switcher Bar (Demo Mode) */}
      <RoleSwitcherBar />

      {/* Navbar */}
      <Navbar onMenuToggle={handleMenuToggle} isMobileMenuOpen={isMobileMenuOpen} />

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen || isMobileMenuOpen}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main
        className={`transition-all duration-300 pt-4 pb-20 lg:pb-6 px-4 lg:px-6 ${
          isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'
        }`}
      >
        <div className="max-w-7xl mx-auto">{renderPage()}</div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNav currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
