import React, { useState } from 'react';
import { InventoryProvider } from '../contexts/InventoryContext';
import { Toaster } from 'sonner';
import { 
  LayoutDashboard,
  Package,
  BarChart3,
  ShoppingCart,
  Users,
  FileBarChart,
  LogOut,
  Search,
  Bell
} from 'lucide-react';

// Import all module components
import InventoryDashboard from './inventory/InventoryDashboard';
import InventoryItems from './inventory/InventoryItems';
import StockManagement from './inventory/StockManagement';
import PurchaseOrders from './inventory/PurchaseOrders';
import VendorManagement from './inventory/VendorManagement';
import ValuationReports from './inventory/ValuationReports';

function DashboardContent({ onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications] = useState(8);
  const [searchQuery, setSearchQuery] = useState('');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <InventoryDashboard onNavigate={setActiveTab} />;
      case 'items':
        return <InventoryItems />;
      case 'stock':
        return <StockManagement />;
      case 'purchase-orders':
        return <PurchaseOrders />;
      case 'vendors':
        return <VendorManagement />;
      case 'reports':
        return <ValuationReports />;
      default:
        return <InventoryDashboard onNavigate={setActiveTab} />;
    }
  };

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Inventory Dashboard', color: 'blue' },
    { id: 'items', icon: Package, label: 'Items', color: 'green' },
    { id: 'stock', icon: BarChart3, label: 'Stock Management', color: 'purple' },
    { id: 'purchase-orders', icon: ShoppingCart, label: 'Purchase Orders', color: 'yellow' },
    { id: 'vendors', icon: Users, label: 'Vendors', color: 'pink' },
    { id: 'reports', icon: FileBarChart, label: 'Valuation & Reports', color: 'cyan' }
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
              <div className="text-xs text-[#64748B]">Inventory Manager</div>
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
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                  isActive 
                    ? 'bg-[#2563EB] text-white shadow-lg' 
                    : 'text-[#64748B] hover:bg-[#DDE9FF] hover:text-[#1E293B]'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-white' : 'text-[#64748B] group-hover:text-[#1E293B]'} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-[#D1E3FF]">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#64748B] hover:bg-white hover:text-[#1E293B] border border-[#D1E3FF] transition-all"
          >
            <LogOut size={20} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Search Bar */}
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search SKU, item name, PO number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4 ml-8">
              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell size={20} className="text-gray-600" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                    {notifications}
                  </span>
                )}
              </button>

              {/* Profile */}
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">Inventory Manager</div>
                  <div className="text-xs text-gray-500">inventory@garageos.com</div>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold">
                  IM
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-8">
          {renderContent()}
        </main>
      </div>

      {/* Toast Notifications */}
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default function InventoryManagerDashboard({ onLogout }) {
  return (
    <InventoryProvider>
      <DashboardContent onLogout={onLogout} />
    </InventoryProvider>
  );
}