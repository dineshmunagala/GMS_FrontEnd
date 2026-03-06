import React, { useState } from 'react';
import { useInventory } from '../../contexts/InventoryContext';
import { toast } from 'sonner';
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  Download,
  Edit2,
  Trash2,
  Eye,
  X,
  Upload
} from 'lucide-react';

export default function InventoryItems() {
  const { items, addItem, updateItem, deleteItem } = useInventory();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    sku: '',
    name: '',
    category: '',
    description: '',
    image: '',
    costPrice: '',
    sellingPrice: '',
    markup: 0,
    currentStock: '',
    minLevel: '',
    maxLevel: '',
    reorderPoint: '',
    status: 'Active'
  });

  // Calculate statistics
  const totalItems = items.length;
  const activeItems = items.filter(item => item.status === 'Active').length;
  const lowStockItems = items.filter(item => item.currentStock <= item.minLevel && item.currentStock > 0).length;
  const outOfStockItems = items.filter(item => item.currentStock === 0).length;

  // Filter items
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    const matchesStatus = filterStatus === 'All' || item.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Get unique categories
  const categories = ['All', ...new Set(items.map(item => item.category))];

  const handleAddItem = () => {
    if (!formData.sku || !formData.name || !formData.category) {
      toast.error('Please fill all required fields');
      return;
    }

    addItem(formData);
    toast.success('Item added successfully');
    setShowAddModal(false);
    resetForm();
  };

  const handleUpdateItem = () => {
    if (!formData.sku || !formData.name || !formData.category) {
      toast.error('Please fill all required fields');
      return;
    }

    updateItem(selectedItem.id, formData);
    toast.success('Item updated successfully');
    setShowAddModal(false);
    resetForm();
  };

  const handleDeleteItem = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteItem(id);
      toast.success('Item deleted successfully');
    }
  };

  const handleEditItem = (item) => {
    setSelectedItem(item);
    setFormData(item);
    setCurrentStep(1);
    setShowAddModal(true);
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowDetailModal(true);
  };

  const resetForm = () => {
    setFormData({
      sku: '',
      name: '',
      category: '',
      description: '',
      image: '',
      costPrice: '',
      sellingPrice: '',
      markup: 0,
      currentStock: '',
      minLevel: '',
      maxLevel: '',
      reorderPoint: '',
      status: 'Active'
    });
    setSelectedItem(null);
    setCurrentStep(1);
  };

  const calculateMarkup = (cost, selling) => {
    if (!cost || !selling) return 0;
    return (((selling - cost) / cost) * 100).toFixed(1);
  };

  const getStockStatus = (item) => {
    if (item.currentStock === 0) return { label: 'Out of Stock', color: 'red' };
    if (item.currentStock <= item.minLevel) return { label: 'Low Stock', color: 'yellow' };
    if (item.currentStock > item.maxLevel) return { label: 'Overstock', color: 'orange' };
    return { label: 'Optimal', color: 'green' };
  };

  const getStockPercentage = (item) => {
    return Math.min((item.currentStock / item.maxLevel) * 100, 100);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Items</h1>
          <p className="text-gray-600 mt-2">Manage all garage parts and items</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Upload size={18} />
            Bulk Import
          </button>
          <button 
            onClick={() => {
              resetForm();
              setShowAddModal(true);
            }}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            Add Item
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="text-blue-600" size={20} />
            </div>
            <span className="text-sm text-gray-600">Total Items</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{totalItems}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Package className="text-green-600" size={20} />
            </div>
            <span className="text-sm text-gray-600">Active Items</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{activeItems}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Package className="text-yellow-600" size={20} />
            </div>
            <span className="text-sm text-gray-600">Low Stock</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{lowStockItems}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Package className="text-red-600" size={20} />
            </div>
            <span className="text-sm text-gray-600">Out of Stock</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{outOfStockItems}</div>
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
                placeholder="Search by SKU or Item Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Image</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">SKU</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Item Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Stock Level</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Min/Max</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Cost Price</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Selling Price</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Markup %</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredItems.map((item) => {
                const stockStatus = getStockStatus(item);
                const stockPercentage = getStockPercentage(item);

                return (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-gray-900">{item.sku}</td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900">{item.name}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.category}</td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-gray-900">{item.currentStock}</div>
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              stockStatus.color === 'red' ? 'bg-red-500' :
                              stockStatus.color === 'yellow' ? 'bg-yellow-500' :
                              stockStatus.color === 'orange' ? 'bg-orange-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${stockPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {item.minLevel} / {item.maxLevel}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">₹{item.costPrice}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">₹{item.sellingPrice}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-lg">
                        {item.markup}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-lg ${
                        stockStatus.color === 'red' ? 'bg-red-100 text-red-700' :
                        stockStatus.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                        stockStatus.color === 'orange' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {stockStatus.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleViewDetails(item)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        <button 
                          onClick={() => handleEditItem(item)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteItem(item.id, item.name)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <Package className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No items found</p>
          </div>
        )}
      </div>

      {/* Add/Edit Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {selectedItem ? 'Edit Item' : 'Add New Item'}
              </h2>
              <button 
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Step Indicator */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                {['Basic Info', 'Images & Specs', 'Pricing', 'Stock Levels'].map((step, index) => (
                  <div key={step} className="flex items-center">
                    <div className={`flex items-center gap-2 ${index + 1 <= currentStep ? 'text-blue-600' : 'text-gray-400'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                        index + 1 <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="text-sm font-medium hidden md:block">{step}</span>
                    </div>
                    {index < 3 && (
                      <div className={`w-12 h-1 mx-2 ${index + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6">
              {/* Step 1: Basic Info */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">SKU *</label>
                      <input
                        type="text"
                        value={formData.sku}
                        onChange={(e) => setFormData({...formData, sku: e.target.value})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., OIL-5W30-001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Item Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Engine Oil 5W-30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Category</option>
                      <option value="Oils & Lubricants">Oils & Lubricants</option>
                      <option value="Brake Parts">Brake Parts</option>
                      <option value="Filters">Filters</option>
                      <option value="Electrical">Electrical</option>
                      <option value="Batteries">Batteries</option>
                      <option value="Suspension">Suspension</option>
                      <option value="Engine Parts">Engine Parts</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="Enter item description..."
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Images & Specs */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Item Image URL</label>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({...formData, image: e.target.value})}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://..."
                    />
                  </div>

                  {formData.image && (
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Preview:</p>
                      <img src={formData.image} alt="Preview" className="w-32 h-32 rounded-lg object-cover border border-gray-200" />
                    </div>
                  )}

                  <div className="p-6 border-2 border-dashed border-gray-300 rounded-xl text-center">
                    <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                    <p className="text-sm text-gray-600">Or drag and drop image here</p>
                    <button className="mt-3 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
                      Browse Files
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Pricing */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Cost Price (₹) *</label>
                      <input
                        type="number"
                        value={formData.costPrice}
                        onChange={(e) => {
                          const cost = e.target.value;
                          setFormData({
                            ...formData, 
                            costPrice: cost,
                            markup: calculateMarkup(cost, formData.sellingPrice)
                          });
                        }}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Selling Price (₹) *</label>
                      <input
                        type="number"
                        value={formData.sellingPrice}
                        onChange={(e) => {
                          const selling = e.target.value;
                          setFormData({
                            ...formData, 
                            sellingPrice: selling,
                            markup: calculateMarkup(formData.costPrice, selling)
                          });
                        }}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700">Markup Percentage</span>
                      <span className="text-2xl font-bold text-blue-600">{formData.markup}%</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Profit: ₹{(formData.sellingPrice - formData.costPrice).toFixed(2)}
                    </p>
                  </div>
                </div>
              )}

              {/* Step 4: Stock Levels */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Current Stock</label>
                      <input
                        type="number"
                        value={formData.currentStock}
                        onChange={(e) => setFormData({...formData, currentStock: parseInt(e.target.value) || 0})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Minimum Level *</label>
                      <input
                        type="number"
                        value={formData.minLevel}
                        onChange={(e) => setFormData({...formData, minLevel: parseInt(e.target.value) || 0})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Maximum Level *</label>
                      <input
                        type="number"
                        value={formData.maxLevel}
                        onChange={(e) => setFormData({...formData, maxLevel: parseInt(e.target.value) || 0})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Reorder Point *</label>
                      <input
                        type="number"
                        value={formData.reorderPoint}
                        onChange={(e) => setFormData({...formData, reorderPoint: parseInt(e.target.value) || 0})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Stock Level Guidelines</h3>
                    <ul className="space-y-2 text-xs text-gray-600">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Optimal: Between minimum and maximum levels</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span>Low Stock: At or below minimum level</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span>Critical: Out of stock</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Overstock: Above maximum level</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                  className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                <div className="text-sm text-gray-600">
                  Step {currentStep} of 4
                </div>

                {currentStep < 4 ? (
                  <button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={selectedItem ? handleUpdateItem : handleAddItem}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {selectedItem ? 'Update Item' : 'Add Item'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Item Detail Modal */}
      {showDetailModal && selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Item Details</h2>
              <button 
                onClick={() => setShowDetailModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.name} 
                    className="w-full h-64 rounded-2xl object-cover border border-gray-200"
                  />

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase">SKU</label>
                      <p className="text-lg font-mono font-bold text-gray-900 mt-1">{selectedItem.sku}</p>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase">Category</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{selectedItem.category}</p>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase">Description</label>
                      <p className="text-gray-700 mt-1">{selectedItem.description}</p>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase">Status</label>
                      <div className="mt-2">
                        <span className={`px-3 py-1 text-sm font-semibold rounded-lg ${
                          getStockStatus(selectedItem).color === 'red' ? 'bg-red-100 text-red-700' :
                          getStockStatus(selectedItem).color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                          getStockStatus(selectedItem).color === 'orange' ? 'bg-orange-100 text-orange-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {getStockStatus(selectedItem).label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Stock Information */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Stock Information</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Current Stock</span>
                        <span className="font-bold text-gray-900">{selectedItem.currentStock}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Minimum Level</span>
                        <span className="font-semibold text-gray-900">{selectedItem.minLevel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Maximum Level</span>
                        <span className="font-semibold text-gray-900">{selectedItem.maxLevel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Reorder Point</span>
                        <span className="font-semibold text-yellow-600">{selectedItem.reorderPoint}</span>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              getStockStatus(selectedItem).color === 'red' ? 'bg-red-500' :
                              getStockStatus(selectedItem).color === 'yellow' ? 'bg-yellow-500' :
                              getStockStatus(selectedItem).color === 'orange' ? 'bg-orange-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${getStockPercentage(selectedItem)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Information */}
                  <div className="bg-blue-50 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Pricing Information</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cost Price</span>
                        <span className="font-bold text-gray-900">₹{selectedItem.costPrice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Selling Price</span>
                        <span className="font-bold text-gray-900">₹{selectedItem.sellingPrice}</span>
                      </div>
                      <div className="flex justify-between pt-4 border-t border-blue-200">
                        <span className="text-gray-600">Markup</span>
                        <span className="text-xl font-bold text-green-600">{selectedItem.markup}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Profit per Unit</span>
                        <span className="font-bold text-green-600">
                          ₹{(selectedItem.sellingPrice - selectedItem.costPrice).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Additional Information</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date Added</span>
                        <span className="font-semibold text-gray-900">{selectedItem.dateAdded}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Movement</span>
                        <span className="font-semibold text-gray-900">{selectedItem.lastMovement}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Stock Value</span>
                        <span className="font-bold text-gray-900">
                          ₹{(selectedItem.currentStock * selectedItem.costPrice).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button 
                      onClick={() => {
                        setShowDetailModal(false);
                        handleEditItem(selectedItem);
                      }}
                      className="flex-1 px-4 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      Edit Item
                    </button>
                    <button className="px-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                      Generate Barcode
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
