import React, { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { Plus, Package, AlertTriangle, TrendingUp, Search } from 'lucide-react';

export default function InventoryParts() {
  const { inventory, branches, addInventoryItem, updateInventoryItem, allocateInventory } = useAdmin();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', category: '', stock: 0, minStock: 0, branch: '', price: 0, status: 'In Stock'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addInventoryItem(formData);
    setFormData({ name: '', category: '', stock: 0, minStock: 0, branch: '', price: 0, status: 'In Stock' });
    setShowForm(false);
  };

  const lowStockItems = inventory.filter(i => i.stock < i.minStock).length;
  const totalValue = inventory.reduce((sum, i) => sum + (i.stock * i.price), 0);

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-black mb-2">Inventory & Parts</h1>
          <p className="text-gray-600 text-sm">Centralized inventory, allocate to branches, and track stock</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 font-semibold shadow-lg">
          <Plus className="w-5 h-5" />
          Add Item
        </button>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <Package className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{inventory.length}</div>
          <div className="text-sm text-gray-600">Total Items</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{lowStockItems}</div>
          <div className="text-sm text-gray-600">Low Stock Alerts</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">₹{(totalValue / 100000).toFixed(1)}L</div>
          <div className="text-sm text-gray-600">Total Value</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <Package className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{inventory.reduce((sum, i) => sum + i.stock, 0)}</div>
          <div className="text-sm text-gray-600">Total Units</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Item Name</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Stock</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Min Stock</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Branch</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Price</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {inventory.map(item => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-black">{item.name}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{item.category}</td>
                <td className="px-6 py-4 text-sm font-semibold text-black">{item.stock}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{item.minStock}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{item.branch}</td>
                <td className="px-6 py-4 text-sm font-semibold text-black">₹{item.price}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === 'In Stock' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => allocateInventory(item.id, 1, 10)} className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
                    Allocate
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Add Inventory Item</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Item Name</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Category</label>
                  <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]">
                    <option value="">Select Category</option>
                    <option>Lubricants</option>
                    <option>Parts</option>
                    <option>Filters</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Stock</label>
                  <input type="number" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Min Stock</label>
                  <input type="number" value={formData.minStock} onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Branch</label>
                  <select value={formData.branch} onChange={(e) => setFormData({ ...formData, branch: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]">
                    <option value="">Select Branch</option>
                    <option>Central Warehouse</option>
                    {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Price (₹)</label>
                  <input type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-900">Add Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
