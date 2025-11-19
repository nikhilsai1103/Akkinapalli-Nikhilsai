import React, { useState } from 'react';
import { Login } from './views/Login';
import { AdminDashboard } from './views/AdminDashboard';
import { StudentDashboard } from './views/StudentDashboard';
import { Sidebar } from './components/Sidebar';
import { Role, NavItem } from './types';
import { LayoutDashboard, BookOpen, Users, Settings, Calendar, FileText } from 'lucide-react';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<Role | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (role: Role) => {
    setCurrentRole(role);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentRole(null);
    setActiveTab('dashboard');
  };

  // Navigation Items Configuration
  const adminNavItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'students', label: 'Students', icon: <Users className="w-5 h-5" /> },
    { id: 'courses', label: 'Courses', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'reports', label: 'Reports', icon: <FileText className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const studentNavItems: NavItem[] = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'schedule', label: 'My Schedule', icon: <Calendar className="w-5 h-5" /> },
    { id: 'courses', label: 'My Courses', icon: <BookOpen className="w-5 h-5" /> },
  ];

  if (!currentRole) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        role={currentRole} 
        items={currentRole === Role.ADMIN ? adminNavItems : studentNavItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 ml-64 transition-all duration-300">
        {/* 
          For this demo, we primarily toggle between Dashboards. 
          In a real router app, these would be distinct routes.
        */}
        {currentRole === Role.ADMIN ? (
          activeTab === 'dashboard' ? <AdminDashboard /> : 
          <div className="p-8 text-center text-slate-500 mt-20">
            <h2 className="text-2xl font-bold text-slate-300 mb-4">Work in Progress</h2>
            <p>The {activeTab} module is currently under development.</p>
          </div>
        ) : (
          activeTab === 'dashboard' ? <StudentDashboard /> :
          <div className="p-8 text-center text-slate-500 mt-20">
            <h2 className="text-2xl font-bold text-slate-300 mb-4">Module Offline</h2>
            <p>Please return to the Overview.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
