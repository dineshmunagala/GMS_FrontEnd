import React, { useState } from 'react';
import { useDashboard } from '../../contexts/DashboardContext';
import { toast } from 'sonner';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  Eye,
  MapPin,
  Phone,
  Mail,
  Star,
  TrendingUp,
  Users,
  Settings,
  ChevronRight
} from 'lucide-react';
import BranchCreationWizard from './BranchCreationWizard';

export default function BranchManagement() {
  const { branches, stats, deleteBranch } = useDashboard();
  const [showWizard, setShowWizard] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewMode, setViewMode] = useState('table'); // table or hierarchy

  const filteredBranches = branches.filter(branch => {
    if (branch.status === 'Deleted') return false;
    const matchesSearch = branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         branch.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         branch.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || branch.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete branch: ${name}?`)) {
      deleteBranch(id);
      toast.success(`Branch ${name} deleted successfully`);
    }
  };

  const handleExport = () => {
    const csv = [
      ['Branch Code', 'Name', 'Category', 'Location', 'Supervisor', 'Status', 'Performance', 'Active Jobs', 'Revenue'],
      ...filteredBranches.map(b => [b.code, b.name, b.category, b.location, b.supervisor, b.status, b.performance, b.activeJobs, b.revenue])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `branches-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Branches exported successfully');
  };

  const categoryColors = {
    'Main Branch': 'bg-blue-50 text-blue-700',
    'Franchise': 'bg-purple-50 text-purple-700',
    'Sub-Branch': 'bg-green-50 text-green-700'
  };

  if (showWizard) {
    return <BranchCreationWizard onClose={() => setShowWizard(false)} />;
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Branch Management</h1>
          <p className="text-gray-600 text-sm">Manage all branches across organizations</p>
        </div>
        <button
          onClick={() => setShowWizard(true)}
          className="flex items-center gap-2 px-5 py-3 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors font-semibold"
        >
          <Plus className="w-5 h-5" />
          Create New Branch
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Branches</span>
            <MapPin className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black">156</div>
          <div className="text-xs text-green-600 mt-1">+8 this month</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Active Branches</span>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">142</div>
          <div className="text-xs text-gray-600 mt-1">91% operational</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Employees</span>
            <Users className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-black">1,248</div>
          <div className="text-xs text-green-600 mt-1">+24 new hires</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Avg Performance</span>
            <Star className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-black">4.5</div>
          <div className="text-xs text-green-600 mt-1">+0.2 vs last month</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by branch name, code, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
              />
            </div>
          </div>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex gap-2 border border-gray-200 rounded-lg p-1">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                viewMode === 'table' ? 'bg-[#2563EB] text-white' : 'text-gray-600 hover:text-black'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setViewMode('hierarchy')}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                viewMode === 'hierarchy' ? 'bg-[#2563EB] text-white' : 'text-gray-600 hover:text-black'
              }`}
            >
              Hierarchy
            </button>
          </div>

          {/* Additional Actions */}
          <button className="p-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={handleExport}
            className="p-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Branch Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Branch Code</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Name</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Category</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Location</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Supervisor</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Performance</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Active Jobs</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">MTD Revenue</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBranches.map((branch, index) => (
                <tr key={index} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="text-sm font-semibold text-black">{branch.code}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <div className="text-sm font-medium text-black">{branch.name}</div>
                      <div className="text-xs text-gray-500">{branch.id}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryColors[branch.category]}`}>
                      {branch.category}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-start gap-2 max-w-xs">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{branch.location}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-700">{branch.supervisor}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-semibold ${
                      branch.status === 'Active' 
                        ? 'bg-green-50 text-green-700' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        branch.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                      {branch.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold text-black">{branch.performance}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm font-semibold text-black">{branch.activeJobs}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm font-bold text-black">{branch.revenue}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors group" title="View Details">
                        <Eye className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                      </button>
                      <button className="p-2 hover:bg-yellow-50 rounded-lg transition-colors group" title="Edit">
                        <Edit className="w-4 h-4 text-gray-400 group-hover:text-yellow-500" />
                      </button>
                      <button
                        onClick={() => handleDelete(branch.id, branch.name)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors group" title="Delete">
                        <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50">
          <div className="text-sm text-gray-600">
            Showing <span className="font-semibold">1-{filteredBranches.length}</span> of <span className="font-semibold">{branches.length}</span> branches
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-white transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 bg-[#2563EB] text-white rounded-lg text-sm font-medium hover:bg-[#1D4ED8] transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}