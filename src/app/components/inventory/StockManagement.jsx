import React, { useState } from 'react';
import { useInventory } from '../../contexts/InventoryContext';
import { toast } from 'sonner';
import { 
  TrendingUp, 
  TrendingDown,
  Plus,
  Search,
  Filter,
  Download,
  X,
  ArrowUpCircle,
  ArrowDownCircle,
  RefreshCw,
  CheckCircle
} from 'lucide-react';

export default function StockManagement() {
  const { items, stockMovements, addStockMovement } = useInventory();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [showGRNModal, setShowGRNModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false);
  const [formData, setFormData] = useState({
    itemId: '',
    quantity: '',
    movementType: '',
    reference: '',
    notes: ''
  });

  // Filter stock movements
  const filteredMovements = stockMovements.filter(movement => {
    const matchesSearch = movement.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         movement.itemSku.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         movement.reference.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'All' || movement.movementType === filterType;
    return matchesSearch && matchesType;
  });

  // Calculate total movements
  const inwardMovements = stockMovements.filter(m => m.movementType === 'Inward').length;
  const outwardMovements = stockMovements.filter(m => m.movementType === 'Outward').length;
  const adjustmentMovements = stockMovements.filter(m => m.movementType === 'Adjustment').length;

  const handleStockMovement = () => {
    if (!formData.itemId || !formData.quantity || !formData.movementType) {
      toast.error('Please fill all required fields');
      return;
    }

    const item = items.find(i => i.id === parseInt(formData.itemId));
    if (!item) {
      toast.error('Item not found');
      return;
    }

    addStockMovement({
      ...formData,
      itemSku: item.sku,
      itemName: item.name,
      quantity: parseInt(formData.quantity)
    });

    toast.success('Stock movement recorded successfully');
    setShowGRNModal(false);
    setShowIssueModal(false);
    setShowAdjustmentModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      itemId: '',
      quantity: '',
      movementType: '',
      reference: '',
      notes: ''
    });
  };

  const getMovementIcon = (type) => {
    switch (type) {
      case 'Inward':
        return <ArrowDownCircle className="text-green-600" size={20} />;
      case 'Outward':
        return <ArrowUpCircle className="text-red-600" size={20} />;
      case 'Adjustment':
        return <RefreshCw className="text-yellow-600" size={20} />;
      default:
        return null;
    }
  };

  const getMovementBadge = (type) => {
    switch (type) {
      case 'Inward':
        return 'bg-green-100 text-green-700';
      case 'Outward':
        return 'bg-red-100 text-red-700';
      case 'Adjustment':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Stock Management</h1>
          <p className="text-gray-600 mt-2">Track and manage stock movements</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => {
              resetForm();
              setFormData({ ...formData, movementType: 'Inward' });
              setShowGRNModal(true);
            }}
            className="px-4 py-2.5 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <ArrowDownCircle size={18} />
            GRN / Inward
          </button>
          <button 
            onClick={() => {
              resetForm();
              setFormData({ ...formData, movementType: 'Outward' });
              setShowIssueModal(true);
            }}
            className="px-4 py-2.5 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
          >
            <ArrowUpCircle size={18} />
            Issue Parts
          </button>
          <button 
            onClick={() => {
              resetForm();
              setFormData({ ...formData, movementType: 'Adjustment' });
              setShowAdjustmentModal(true);
            }}
            className="px-4 py-2.5 bg-yellow-600 text-white rounded-xl font-semibold hover:bg-yellow-700 transition-colors flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Adjustment
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-blue-600" size={20} />
            </div>
            <span className="text-sm text-gray-600">Total Movements</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{stockMovements.length}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <ArrowDownCircle className="text-green-600" size={20} />
            </div>
            <span className="text-sm text-gray-600">Inward</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{inwardMovements}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <ArrowUpCircle className="text-red-600" size={20} />
            </div>
            <span className="text-sm text-gray-600">Outward</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{outwardMovements}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <RefreshCw className="text-yellow-600" size={20} />
            </div>
            <span className="text-sm text-gray-600">Adjustments</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{adjustmentMovements}</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by item, SKU, or reference number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Movement Types</option>
            <option value="Inward">Inward</option>
            <option value="Outward">Outward</option>
            <option value="Adjustment">Adjustment</option>
          </select>

          <button className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Stock Movements Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date & Time</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Item SKU</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Item Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Quantity</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Movement Type</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Reference #</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Created By</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMovements.map((movement) => (
                <tr key={movement.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900">{movement.date}</td>
                  <td className="px-6 py-4 text-sm font-mono text-gray-900">{movement.itemSku}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{movement.itemName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getMovementIcon(movement.movementType)}
                      <span className="font-bold text-gray-900">{movement.quantity}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-lg ${getMovementBadge(movement.movementType)}`}>
                      {movement.movementType}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-blue-600">{movement.reference}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{movement.createdBy}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{movement.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredMovements.length === 0 && (
          <div className="text-center py-12">
            <TrendingUp className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No stock movements found</p>
          </div>
        )}
      </div>

      {/* Stock Movement Modal (Generic for all types) */}
      {(showGRNModal || showIssueModal || showAdjustmentModal) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl">
            <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {showGRNModal && 'Goods Receipt Note (GRN)'}
                {showIssueModal && 'Issue Parts'}
                {showAdjustmentModal && 'Stock Adjustment'}
              </h2>
              <button 
                onClick={() => {
                  setShowGRNModal(false);
                  setShowIssueModal(false);
                  setShowAdjustmentModal(false);
                  resetForm();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Select Item */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Item *</label>
                <select
                  value={formData.itemId}
                  onChange={(e) => setFormData({...formData, itemId: e.target.value})}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select an item</option>
                  {items.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.sku} - {item.name} (Current Stock: {item.currentStock})
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Quantity * {showAdjustmentModal && '(Use negative for reduction)'}
                </label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter quantity"
                />
              </div>

              {/* Reference Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Reference Number *
                  {showGRNModal && ' (PO Number)'}
                  {showIssueModal && ' (Job Card Number)'}
                </label>
                <input
                  type="text"
                  value={formData.reference}
                  onChange={(e) => setFormData({...formData, reference: e.target.value})}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={
                    showGRNModal ? 'e.g., PO-2024-001' :
                    showIssueModal ? 'e.g., JC-2024-145' :
                    'e.g., ADJ-2024-012'
                  }
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Notes {showAdjustmentModal && '(Reason - Mandatory)'}
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder={
                    showAdjustmentModal 
                      ? 'Enter reason for adjustment (Damage / Loss / Expiry / Correction)' 
                      : 'Enter notes...'
                  }
                ></textarea>
              </div>

              {/* Approval Note for Adjustments */}
              {showAdjustmentModal && formData.quantity && Math.abs(parseInt(formData.quantity)) > 10 && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-yellow-600 mt-0.5" size={20} />
                    <div>
                      <p className="text-sm font-semibold text-yellow-900">Requires Admin Approval</p>
                      <p className="text-xs text-yellow-700 mt-1">
                        Adjustments over 10 units require Admin or Super Admin approval.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowGRNModal(false);
                    setShowIssueModal(false);
                    setShowAdjustmentModal(false);
                    resetForm();
                  }}
                  className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleStockMovement}
                  className={`flex-1 px-4 py-2.5 text-white rounded-xl font-semibold transition-colors ${
                    showGRNModal ? 'bg-green-600 hover:bg-green-700' :
                    showIssueModal ? 'bg-red-600 hover:bg-red-700' :
                    'bg-yellow-600 hover:bg-yellow-700'
                  }`}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
