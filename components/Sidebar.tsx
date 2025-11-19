import React from 'react';
import { NavItem, Role } from '../types';
import { GraduationCap, LogOut } from 'lucide-react';

interface SidebarProps {
  role: Role;
  items: NavItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ role, items, activeTab, onTabChange, onLogout }) => {
  return (
    <div className="w-64 bg-indigo-900 text-white h-screen flex flex-col shadow-xl fixed left-0 top-0 z-20">
      <div className="p-6 flex items-center gap-3 border-b border-indigo-800">
        <div className="bg-white p-2 rounded-lg">
            <GraduationCap className="text-indigo-900 w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight">Nova Academica</h1>
          <p className="text-xs text-indigo-300 uppercase tracking-wider">{role} PORTAL</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto no-scrollbar">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-indigo-600 text-white shadow-md translate-x-1'
                : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-indigo-800">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 text-indigo-200 hover:text-white hover:bg-indigo-800 w-full px-4 py-3 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};
