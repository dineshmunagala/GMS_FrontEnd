import React, { useState } from 'react';
import { useDashboard } from '../../contexts/DashboardContext';
import { toast } from 'sonner';
import { Building2, Plus, Search, Eye, Edit, Settings, MapPin, Calendar, IndianRupee, Trash2, Download } from 'lucide-react';

export default function OrganizationManagement() {
  const { organizations, addOrganization, updateOrganization, deleteOrganization } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingOrg, setEditingOrg] = useState(null);
  const [viewingOrg, setViewingOrg] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    taxId: '',
    address: '',
    financialYear: '2024-2025',
    status: 'Active'
  });

  const filteredOrgs = organizations.filter(org => {
    if (org.status === 'Deleted') return false;
    return org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.id.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete organization: ${name}?`)) {
      deleteOrganization(id);
      toast.success(`Organization ${name} deleted successfully`);
    }
  };

  const handleViewDetails = (org) => {
    setViewingOrg(org);
  };

  const handleEdit = (org) => {
    setEditingOrg(org);
  };

  const handleSettings = (org) => {
    toast.info(`Opening settings for ${org.name}`);
    // Future: Open settings modal
  };

  const handleExport = () => {
    const csv = [
      ['Org ID', 'Name', 'UUID', 'Tax ID', 'Address', 'Financial Year', 'Branches', 'Employees', 'Revenue', 'Status'],
      ...filteredOrgs.map(o => [o.id, o.name, o.uuid, o.taxId, o.address, o.financialYear, o.branches, o.employees, o.revenue, o.status])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `organizations-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Organizations exported successfully');
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Organization Management</h1>
          <p className="text-gray-600 text-sm">Manage all organizations in the system</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-5 py-3 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Organization
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Organizations</span>
            <Building2 className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black">24</div>
          <div className="text-xs text-green-600 mt-1">+2 this quarter</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Branches</span>
            <MapPin className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-black">156</div>
          <div className="text-xs text-gray-600 mt-1">Across all orgs</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Revenue</span>
            <IndianRupee className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">₹45.2Cr</div>
          <div className="text-xs text-green-600 mt-1">+12% YoY</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Compliance Rate</span>
            <Calendar className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-black">98%</div>
          <div className="text-xs text-green-600 mt-1">Audit ready</div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search organizations by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
          />
        </div>
      </div>

      {/* Organization Cards */}
      <div className="space-y-4">
        {filteredOrgs.map((org, index) => (
          <div key={index} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-black mb-1">{org.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{org.id}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {org.address}
                    </div>
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full">
                {org.status}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-6 mb-4">
              <div>
                <span className="text-xs text-gray-500 block mb-1">UUID</span>
                <span className="text-sm font-mono text-gray-800">{org.uuid.slice(0, 8)}...</span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Tax ID</span>
                <span className="text-sm font-medium text-black">{org.taxId}</span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Financial Year</span>
                <span className="text-sm font-medium text-black">{org.financialYear}</span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Branches</span>
                <span className="text-sm font-bold text-black">{org.branches}</span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Employees</span>
                <span className="text-sm font-bold text-black">{org.employees}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="text-sm">
                <span className="text-gray-600">Total Revenue: </span>
                <span className="font-bold text-black">{org.revenue}</span>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium" onClick={() => handleViewDetails(org)}>
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium" onClick={() => handleEdit(org)}>
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium" onClick={() => handleSettings(org)}>
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium" onClick={() => handleDelete(org.id, org.name)}>
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Export Button */}
      <div className="mt-6">
        <button className="flex items-center gap-2 px-5 py-3 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors font-semibold" onClick={handleExport}>
          <Download className="w-5 h-5" />
          Export Organizations
        </button>
      </div>

      {/* View Details Modal */}
      {viewingOrg && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Organization Details</h2>
              <p className="text-sm text-gray-600 mt-1">Viewing details for {viewingOrg.name}</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">ORGANIZATION ID</label>
                  <p className="text-sm font-medium text-black">{viewingOrg.id}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">UUID</label>
                  <p className="text-sm font-mono text-gray-700">{viewingOrg.uuid}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">ORGANIZATION NAME</label>
                  <p className="text-sm font-medium text-black">{viewingOrg.name}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">TAX ID (GST)</label>
                  <p className="text-sm text-gray-700">{viewingOrg.taxId}</p>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-2">ADDRESS</label>
                  <p className="text-sm text-gray-700">{viewingOrg.address}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">FINANCIAL YEAR</label>
                  <p className="text-sm text-gray-700">{viewingOrg.financialYear}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">STATUS</label>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    viewingOrg.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {viewingOrg.status}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-black">{viewingOrg.branches}</div>
                  <div className="text-xs text-gray-600 mt-1">Total Branches</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-black">{viewingOrg.employees}</div>
                  <div className="text-xs text-gray-600 mt-1">Total Employees</div>
                </div>
                <div className="bg-green-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-black">₹{(viewingOrg.revenue / 10000000).toFixed(1)}Cr</div>
                  <div className="text-xs text-gray-600 mt-1">Total Revenue</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setViewingOrg(null)}
                className="px-5 py-2.5 bg-[#2563EB] text-white rounded-lg font-medium hover:bg-[#1D4ED8] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingOrg && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Edit Organization</h2>
              <p className="text-sm text-gray-600 mt-1">Update organization details</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">ORGANIZATION NAME *</label>
                  <input
                    type="text"
                    defaultValue={editingOrg.name}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">TAX ID (GST) *</label>
                  <input
                    type="text"
                    defaultValue={editingOrg.taxId}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">ADDRESS *</label>
                <input
                  type="text"
                  defaultValue={editingOrg.address}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">FINANCIAL YEAR *</label>
                  <select
                    defaultValue={editingOrg.financialYear}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  >
                    <option value="Apr-Mar">April - March</option>
                    <option value="Jan-Dec">January - December</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">STATUS *</label>
                  <select
                    defaultValue={editingOrg.status}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setEditingOrg(null)}
                className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  updateOrganization(editingOrg.id, { lastModified: new Date().toISOString() });
                  toast.success('Organization updated successfully');
                  setEditingOrg(null);
                }}
                className="px-5 py-2.5 bg-[#2563EB] text-white rounded-lg font-medium hover:bg-[#1D4ED8] transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Organization Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Add New Organization</h2>
              <p className="text-sm text-gray-600 mt-1">Create a new organization in the system</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">ORGANIZATION NAME *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g., Mantha Auto Services"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">TAX ID (GST) *</label>
                  <input
                    type="text"
                    value={formData.taxId}
                    onChange={(e) => setFormData({...formData, taxId: e.target.value})}
                    placeholder="e.g., 27AABCU9603R1ZM"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">ADDRESS *</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="Enter complete address"
                  rows="3"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">FINANCIAL YEAR *</label>
                  <select
                    value={formData.financialYear}
                    onChange={(e) => setFormData({...formData, financialYear: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  >
                    <option value="2024-2025">2024-2025 (Apr - Mar)</option>
                    <option value="2023-2024">2023-2024 (Apr - Mar)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">STATUS *</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setFormData({ name: '', taxId: '', address: '', financialYear: '2024-2025', status: 'Active' });
                }}
                className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (!formData.name || !formData.taxId || !formData.address) {
                    toast.error('Please fill all required fields');
                    return;
                  }
                  addOrganization(formData);
                  toast.success(`Organization "${formData.name}" created successfully`);
                  setShowCreateModal(false);
                  setFormData({ name: '', taxId: '', address: '', financialYear: '2024-2025', status: 'Active' });
                }}
                className="px-5 py-2.5 bg-[#2563EB] text-white rounded-lg font-medium hover:bg-[#1D4ED8] transition-colors"
              >
                Create Organization
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}