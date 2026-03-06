import React, { useState } from 'react';
import { DashboardProvider } from '../contexts/DashboardContext';
import InteractiveDashboardHome from './dashboard/InteractiveDashboardHome';
import OrganizationManagement from './dashboard/OrganizationManagement';
import BranchManagement from './dashboard/BranchManagement';
import UserManagement from './dashboard/UserManagement';
import ApprovalCenter from './dashboard/ApprovalCenter';
import SystemConfiguration from './dashboard/SystemConfiguration';
import AuditLogs from './dashboard/AuditLogs';
import { Toaster } from 'sonner';
import { 
  LayoutDashboard, 
  Building2, 
  GitBranch, 
  Users, 
  CheckSquare, 
  Settings, 
  FileText,
  LogOut,
  Bell,
  Search,
  Plus,
  UserPlus,
  FolderPlus,
  ClipboardCheck,
  Download,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

export default function SuperAdminDashboard({ onLogout }) {
  return (
    <DashboardProvider>
      <Toaster position="top-right" richColors />
      <DashboardContent onLogout={onLogout} />
    </DashboardProvider>
  );
}

function DashboardContent({ onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications] = useState(12);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'organizations', label: 'Organizations', icon: Building2 },
    { id: 'branches', label: 'Branches', icon: GitBranch },
    { id: 'users', label: 'Users & Access', icon: Users },
    { id: 'approvals', label: 'Approval Center', icon: CheckSquare },
    { id: 'system', label: 'System Config', icon: Settings },
    { id: 'audit', label: 'Audit Logs', icon: FileText }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <InteractiveDashboardHome onNavigate={setActiveTab} />;
      case 'organizations':
        return <OrganizationManagement />;
      case 'branches':
        return <BranchManagement />;
      case 'users':
        return <UserManagement />;
      case 'approvals':
        return <ApprovalCenter />;
      case 'system':
        return <SystemConfiguration />;
      case 'audit':
        return <AuditLogs />;
      default:
        return <InteractiveDashboardHome onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F7FA]">
      {/* Sidebar */}
      <aside className="w-[280px] bg-[#EBF3FF] text-[#1E293B] border-r border-[#D1E3FF] flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-[#D1E3FF]">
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
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-[#1E293B]">Mantha Tech</span>
              <span className="text-xs text-[#64748B]">Super Admin</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                  isActive 
                    ? 'bg-[#2563EB] text-white font-semibold shadow-lg' 
                    : 'text-[#64748B] hover:bg-[#DDE9FF] hover:text-[#1E293B]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-[#D1E3FF]">
          <div className="flex items-center gap-3 mb-4 px-4 py-3 rounded-xl bg-white border border-[#D1E3FF]">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center font-bold text-white">
              SA
            </div>
            <div className="flex-1">
              <div className="font-semibold text-sm text-[#1E293B]">Super Admin</div>
              <div className="text-xs text-[#64748B]">admin@manthatech.com</div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-[#D1E3FF] rounded-lg text-[#64748B] hover:bg-white hover:text-[#1E293B] transition-all text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Search */}
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search organizations, branches, users..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5F7FA] border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4 ml-8">
              {/* Notifications */}
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                    {notifications}
                  </span>
                )}
              </button>

              {/* Quick Actions */}
              <button 
                onClick={() => setShowQuickActions(!showQuickActions)}
                className="px-4 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors text-sm font-semibold"
              >
                Quick Actions
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>

      {/* Quick Actions Dropdown */}
      {showQuickActions && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowQuickActions(false)}
          />
          <div className="fixed top-20 right-8 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8]">
              <h3 className="font-bold text-white">Quick Actions</h3>
              <p className="text-xs text-blue-100 mt-1">Perform common tasks quickly</p>
            </div>
            <div className="p-3 max-h-96 overflow-y-auto">
              <button
                onClick={() => {
                  setActiveTab('organizations');
                  setShowQuickActions(false);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left mb-2"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Plus className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">Create Organization</div>
                  <div className="text-xs text-gray-500">Add new organization</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab('branches');
                  setShowQuickActions(false);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left mb-2"
              >
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <FolderPlus className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">Create Branch</div>
                  <div className="text-xs text-gray-500">Add new branch location</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab('users');
                  setShowQuickActions(false);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left mb-2"
              >
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <UserPlus className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">Create User</div>
                  <div className="text-xs text-gray-500">Add new admin user</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab('approvals');
                  setShowQuickActions(false);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left mb-2"
              >
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                  <ClipboardCheck className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">View Approvals</div>
                  <div className="text-xs text-gray-500">12 pending requests</div>
                </div>
              </button>

              <div className="border-t border-gray-200 my-2" />

              <button
                onClick={() => {
                  setActiveTab('audit');
                  setShowQuickActions(false);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left mb-2"
              >
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                  <Download className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">Export Reports</div>
                  <div className="text-xs text-gray-500">Download audit logs</div>
                </div>
              </button>

              <button
                onClick={() => {
                  window.location.reload();
                  setShowQuickActions(false);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">Refresh Dashboard</div>
                  <div className="text-xs text-gray-500">Reload all data</div>
                </div>
              </button>
            </div>
          </div>
        </>
      )}

      {/* Notifications Panel */}
      {showNotifications && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowNotifications(false)}
          />
          <div className="fixed top-20 right-8 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white">Notifications</h3>
                  <p className="text-xs text-blue-100 mt-1">{notifications} unread notifications</p>
                </div>
                <button className="text-xs text-blue-100 font-semibold hover:text-white">
                  Mark all read
                </button>
              </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-black mb-1">High Priority Approval</div>
                    <div className="text-xs text-gray-600 mb-2">Capital expense request for ₹2,50,000 requires immediate attention</div>
                    <div className="text-xs text-gray-400">5 minutes ago</div>
                  </div>
                  <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0 mt-2" />
                </div>
              </div>

              <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckSquare className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-black mb-1">Branch Activated</div>
                    <div className="text-xs text-gray-600 mb-2">Jaipur Pink City branch is now live and operational</div>
                    <div className="text-xs text-gray-400">1 hour ago</div>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0 mt-2" />
                </div>
              </div>

              <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <UserPlus className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-black mb-1">New User Added</div>
                    <div className="text-xs text-gray-600 mb-2">Amit Sharma has been added as Regional Manager</div>
                    <div className="text-xs text-gray-400">2 hours ago</div>
                  </div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2" />
                </div>
              </div>

              <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-yellow-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-black mb-1">System Alert</div>
                    <div className="text-xs text-gray-600 mb-2">Database backup scheduled for tonight at 2:00 AM</div>
                    <div className="text-xs text-gray-400">3 hours ago</div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-black mb-1">Organization Updated</div>
                    <div className="text-xs text-gray-600 mb-2">AutoCare India updated their tax information</div>
                    <div className="text-xs text-gray-400">5 hours ago</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-3 border-t border-gray-200 bg-gray-50">
              <button className="w-full text-center text-sm font-semibold text-black hover:text-gray-700 transition-colors">
                View All Notifications
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}