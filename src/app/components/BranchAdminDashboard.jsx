import React, { useState } from 'react';
import { BranchAdminProvider } from '../contexts/BranchAdminContext';
import BranchOverview from './branchadmin/BranchOverview';
import BranchPerformance from './branchadmin/BranchPerformance';
import EmployeeList from './branchadmin/EmployeeList';
import EmployeeForm from './branchadmin/EmployeeForm';
import AttendanceLeave from './branchadmin/AttendanceLeave';
import { Toaster } from 'sonner';
import { Building2, TrendingUp, Users, Calendar, LogOut, Bell, Search } from 'lucide-react';

function DashboardContent({ onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [notifications] = useState(8);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <BranchOverview />;
      case 'performance':
        return <BranchPerformance />;
      case 'employees':
        return (
          <EmployeeList
            onCreateEmployee={() => {
              setSelectedEmployee(null);
              setShowEmployeeForm(true);
            }}
            onEditEmployee={(employee) => {
              setSelectedEmployee(employee);
              setShowEmployeeForm(true);
            }}
          />
        );
      case 'attendance':
        return <AttendanceLeave />;
      default:
        return <BranchOverview />;
    }
  };

  const menuItems = [
    { id: 'overview', icon: Building2, label: 'Branch Overview' },
    { id: 'performance', icon: TrendingUp, label: 'Performance' },
    { id: 'employees', icon: Users, label: 'Employees' },
    { id: 'attendance', icon: Calendar, label: 'Attendance & Leave' }
  ];

  return (
    <div className="flex h-screen bg-[#F5F7FA]">
      {/* Sidebar */}
      <aside className="w-72 bg-[#EBF3FF] text-[#1E293B] border-r border-[#D1E3FF] flex flex-col">
        {/* Logo */}
        <div className="p-8 border-b border-[#D1E3FF]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
              >
                <path 
                  d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" 
                  fill="currentColor"
                />
              </svg>
            </div>
            <div>
              <div className="font-bold tracking-tight text-[#1E293B]">Mantha Tech</div>
              <div className="text-xs text-[#64748B]">Branch Admin</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-[#2563EB] text-white font-semibold shadow-lg'
                    : 'text-[#64748B] hover:bg-[#DDE9FF] hover:text-[#1E293B]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-[#D1E3FF]">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[#D1E3FF] mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              BA
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-[#1E293B] truncate">Branch Admin</div>
              <div className="text-xs text-[#64748B] truncate">admin@mumbai.branch</div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-[#D1E3FF] rounded-xl text-[#64748B] hover:bg-white hover:text-[#1E293B] transition-colors font-medium text-sm"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees, reports..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 ml-8">
              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                    {notifications}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>

      {/* Employee Form Modal */}
      {showEmployeeForm && (
        <EmployeeForm
          employee={selectedEmployee}
          onClose={() => {
            setShowEmployeeForm(false);
            setSelectedEmployee(null);
          }}
          onSuccess={() => {
            setShowEmployeeForm(false);
            setSelectedEmployee(null);
          }}
        />
      )}
    </div>
  );
}

export default function BranchAdminDashboard({ onLogout }) {
  return (
    <BranchAdminProvider>
      <Toaster position="top-right" richColors />
      <DashboardContent onLogout={onLogout} />
    </BranchAdminProvider>
  );
}