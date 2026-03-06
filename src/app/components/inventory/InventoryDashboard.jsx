import React from 'react';
import { useInventory } from '../../contexts/InventoryContext';
import { toast } from 'sonner';
import { 
  DollarSign, 
  Package, 
  AlertTriangle, 
  XCircle,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  FileText,
  Users,
  ClipboardCheck,
  ArrowRight
} from 'lucide-react';

export default function InventoryDashboard({ onNavigate }) {
  const { items, purchaseOrders, vendors, stockMovements } = useInventory();

  // Calculate statistics
  const totalInventoryValue = items.reduce((sum, item) => sum + (item.currentStock * item.costPrice), 0);
  const totalActiveItems = items.filter(item => item.status === 'Active').length;
  const lowStockItems = items.filter(item => item.currentStock <= item.minLevel && item.currentStock > 0);
  const outOfStockItems = items.filter(item => item.currentStock === 0);
  const overstockItems = items.filter(item => item.currentStock > item.maxLevel);

  const pendingPOs = purchaseOrders.filter(po => po.status === 'Pending' || po.status === 'Pending Approval').length;
  const pendingApprovals = purchaseOrders.filter(po => po.status === 'Pending Approval').length;

  // Stock status breakdown
  const optimalStock = items.filter(item => 
    item.currentStock > item.minLevel && item.currentStock <= item.maxLevel
  ).length;

  const handleCreatePO = (item) => {
    toast.success(`Creating PO for ${item.name}...`);
    // Navigate to Purchase Orders
    if (onNavigate) {
      onNavigate('purchase-orders');
    }
  };

  const handleUrgentReorder = (item) => {
    toast.success(`Urgent reorder initiated for ${item.name}`);
    // Navigate to Purchase Orders
    if (onNavigate) {
      onNavigate('purchase-orders');
    }
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'create-po':
        toast.success('Redirecting to Purchase Orders...');
        if (onNavigate) onNavigate('purchase-orders');
        break;
      case 'stock-adjustment':
        toast.success('Redirecting to Stock Management...');
        if (onNavigate) onNavigate('stock');
        break;
      case 'stock-audit':
        toast.info('Stock Audit feature - Coming soon');
        break;
      case 'generate-report':
        toast.success('Redirecting to Reports...');
        if (onNavigate) onNavigate('reports');
        break;
      default:
        break;
    }
  };

  const handlePendingAction = (action) => {
    switch (action) {
      case 'purchase-orders':
        if (onNavigate) onNavigate('purchase-orders');
        break;
      case 'approvals':
        toast.info('PO Approvals require Admin access');
        break;
      case 'invoices':
        toast.info('Vendor Invoices - Coming soon');
        break;
      case 'audits':
        toast.info('Stock Audits - Coming soon');
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Inventory Dashboard</h1>
        <p className="text-gray-600 mt-2">Monitor and manage your garage inventory</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Inventory Value */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <DollarSign className="text-blue-600" size={24} />
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-green-600">
              <TrendingUp size={14} />
              +12.5%
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">₹{(totalInventoryValue / 1000).toFixed(1)}K</div>
          <div className="text-sm text-gray-600 mt-1">Total Inventory Value</div>
        </div>

        {/* Total Active Items */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Package className="text-green-600" size={24} />
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-green-600">
              <TrendingUp size={14} />
              +5
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{totalActiveItems}</div>
          <div className="text-sm text-gray-600 mt-1">Total Active Items</div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="text-yellow-600" size={24} />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-lg">
              WARNING
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{lowStockItems.length}</div>
          <div className="text-sm text-gray-600 mt-1">Low Stock Alerts</div>
        </div>

        {/* Out of Stock Items */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <XCircle className="text-red-600" size={24} />
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-lg">
              CRITICAL
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{outOfStockItems.length}</div>
          <div className="text-sm text-gray-600 mt-1">Out of Stock Items</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Stock Status & Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stock Status Overview */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Stock Status Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2"></div>
                <div className="text-2xl font-bold text-gray-900">{optimalStock}</div>
                <div className="text-xs text-gray-600 mt-1">Optimal</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-xl">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mx-auto mb-2"></div>
                <div className="text-2xl font-bold text-gray-900">{lowStockItems.length}</div>
                <div className="text-xs text-gray-600 mt-1">Low Stock</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-xl">
                <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-2"></div>
                <div className="text-2xl font-bold text-gray-900">{outOfStockItems.length}</div>
                <div className="text-xs text-gray-600 mt-1">Critical</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-xl">
                <div className="w-3 h-3 bg-orange-500 rounded-full mx-auto mb-2"></div>
                <div className="text-2xl font-bold text-gray-900">{overstockItems.length}</div>
                <div className="text-xs text-gray-600 mt-1">Overstock</div>
              </div>
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Low Stock Alerts</h2>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-lg">
                {lowStockItems.length} Items
              </span>
            </div>
            <div className="space-y-3">
              {lowStockItems.slice(0, 4).map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <div className="font-semibold text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-600">{item.sku}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">
                      {item.currentStock} / {item.minLevel}
                    </div>
                    <div className="text-xs text-yellow-600">Reorder: {item.reorderPoint}</div>
                  </div>
                  <button className="ml-4 px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors" onClick={() => handleCreatePO(item)}>
                    Create PO
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Out of Stock Items */}
          {outOfStockItems.length > 0 && (
            <div className="bg-white rounded-2xl p-6 border border-red-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Out of Stock - Critical</h2>
                <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-lg">
                  {outOfStockItems.length} Items
                </span>
              </div>
              <div className="space-y-3">
                {outOfStockItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <div className="font-semibold text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-600">{item.sku}</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-red-700 transition-colors" onClick={() => handleUrgentReorder(item)}>
                      Urgent Reorder
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Pending Actions & Quick Actions */}
        <div className="space-y-6">
          {/* Pending Actions Panel */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Pending Actions</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors text-left" onClick={() => handlePendingAction('purchase-orders')}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="text-blue-600" size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Purchase Orders</div>
                    <div className="text-xs text-gray-600">{pendingPOs} pending</div>
                  </div>
                </div>
                <ArrowRight className="text-blue-600" size={20} />
              </button>

              <button className="w-full flex items-center justify-between p-4 bg-yellow-50 rounded-xl hover:bg-yellow-100 transition-colors text-left" onClick={() => handlePendingAction('approvals')}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <FileText className="text-yellow-600" size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">PO Approvals</div>
                    <div className="text-xs text-gray-600">{pendingApprovals} pending</div>
                  </div>
                </div>
                <ArrowRight className="text-yellow-600" size={20} />
              </button>

              <button className="w-full flex items-center justify-between p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors text-left" onClick={() => handlePendingAction('invoices')}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="text-purple-600" size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Vendor Invoices</div>
                    <div className="text-xs text-gray-600">3 pending</div>
                  </div>
                </div>
                <ArrowRight className="text-purple-600" size={20} />
              </button>

              <button className="w-full flex items-center justify-between p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors text-left" onClick={() => handlePendingAction('audits')}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <ClipboardCheck className="text-green-600" size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Stock Audits</div>
                    <div className="text-xs text-gray-600">1 due</div>
                  </div>
                </div>
                <ArrowRight className="text-green-600" size={20} />
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
            <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors" onClick={() => handleQuickAction('create-po')}>
                Create Purchase Order
              </button>
              <button className="w-full px-4 py-3 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors" onClick={() => handleQuickAction('stock-adjustment')}>
                Stock Adjustment
              </button>
              <button className="w-full px-4 py-3 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors" onClick={() => handleQuickAction('stock-audit')}>
                Conduct Stock Audit
              </button>
              <button className="w-full px-4 py-3 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors" onClick={() => handleQuickAction('generate-report')}>
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}