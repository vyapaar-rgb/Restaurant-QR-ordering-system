import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SystemSwitcher } from './components/navigation/SystemSwitcher';
import { CustomerView } from './components/customer/CustomerView';
import { KitchenDisplay } from './components/kds/KitchenDisplay';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Toast } from './components/Toast';

const AppContent: React.FC = () => {
  const { currentView } = useApp();

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Toast Notifications */}
      <Toast />

      {/* Top System Switcher Bar */}
      <SystemSwitcher />

      {/* Main View Router */}
      <div className="flex-1 flex flex-col">
        {currentView === 'customer' && <CustomerView />}
        {currentView === 'kds' && <KitchenDisplay />}
        {currentView === 'admin' && <AdminDashboard />}
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
