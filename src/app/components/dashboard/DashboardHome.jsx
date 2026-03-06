import React, { useState, useEffect } from 'react';
import { useDashboard } from '../../contexts/DashboardContext';
import { toast } from 'sonner';
import { 
  Building2, 
  GitBranch, 
  Users, 
  UserCheck, 
  ClipboardList, 
  IndianRupee,
  AlertCircle,
  TrendingUp,
  Activity,
  Package,
  Clock,
  MapPin,
  ChevronRight,
  Download,
  RefreshCw
} from 'lucide-react';

export default function DashboardHome() {
  const { stats, branches, approvals, approveRequest, rejectRequest } = useDashboard();
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [showRejectModal, setShowRejectModal] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setLastRefresh(new Date());
        toast.info('Dashboard refreshed', { duration: 1000 });
      }, 30000); // 30 seconds
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const handleManualRefresh = () => {
    setLastRefresh(new Date());
    toast.success('Dashboard refreshed');
  };

  const handleDownloadRevenue = () => {
    const csv = [
      ['Branch', 'Revenue', 'Status'],
      ...revenueData.map(r => [r.branch, r.revenue, r.status])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `revenue-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Revenue report downloaded');
  };

  const handleApprove = (id) => {
    if (window.confirm('Are you sure you want to approve this request?')) {
      approveRequest(id);
      toast.success('Request approved successfully');
    }
  };

  const handleRejectClick = (id) => {
    setShowRejectModal(id);
    setRejectReason('');
  };

  const handleRejectConfirm = () => {
    if (!rejectReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    rejectRequest(showRejectModal, rejectReason);
    toast.success('Request rejected');
    setShowRejectModal(null);
    setRejectReason('');
  };

  const handleToggleAutoRefresh = () => {
    setAutoRefresh(!autoRefresh);
    toast.info(autoRefresh ? 'Auto-refresh disabled' : 'Auto-refresh enabled');
  };

  const kpiData = [
    { label: 'Total Organizations', value: stats.totalOrganizations, icon: Building2, change: '+2', color: 'blue' },
    { label: 'Total Branches', value: stats.totalBranches, icon: GitBranch, change: '+8', color: 'purple', subtext: `${stats.activeBranches} Active / ${stats.totalBranches - stats.activeBranches} Inactive` },
    { label: 'Total Employees', value: stats.totalEmployees.toLocaleString(), icon: Users, change: '+24', color: 'green' },
    { label: 'Total Customers', value: stats.totalCustomers.toLocaleString(), icon: UserCheck, change: '+234', color: 'indigo' },
    { label: 'Active Job Cards', value: stats.activeJobs, icon: ClipboardList, change: '-5', color: 'orange' },
    { label: 'MTD Revenue', value: `₹${(stats.mtdRevenue / 100000).toFixed(1)}L`, icon: IndianRupee, change: '+12%', color: 'green' },
    { label: 'Pending Approvals', value: stats.pendingApprovals, icon: AlertCircle, change: '+7', color: 'red', urgent: stats.pendingApprovals > 0 },
    { label: 'System Health', value: `${stats.systemHealth}%`, icon: Activity, change: 'Stable', color: 'green' }
  ];

  const revenueData = branches
    .filter(b => b.status === 'Active')
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8)
    .map(branch => ({
      branch: branch.name,
      revenue: branch.revenue,
      status: branch.revenue > 600000 ? 'high' : branch.revenue > 300000 ? 'medium' : 'low'
    }));

  const liveOperations = [
    { label: 'Jobs In Progress', value: '47', color: 'blue', icon: Activity },
    { label: 'Customers Waiting', value: '12', color: 'orange', icon: Clock },
    { label: 'Inventory Alerts', value: '8', color: 'red', icon: Package },
    { label: 'Active Users', value: '324', color: 'green', icon: Users }
  ];

  const pendingApprovals = approvals.map(approval => ({
    id: approval.id,
    requester: approval.requester,
    branch: approval.branch,
    amount: `₹${approval.amount.toLocaleString()}`,
    type: approval.type,
    priority: approval.priority,
    sla: approval.sla,
    status: approval.status
  }));

  const alerts = [
    { type: 'critical', message: 'Database backup failed at Chennai Marina branch', time: '5 mins ago' },
    { type: 'warning', message: 'High API latency detected in North Region', time: '12 mins ago' },
    { type: 'info', message: 'New branch registration: Jaipur Pink City', time: '1 hour ago' }
  ];

  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));

  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">Super Admin Dashboard</h1>
        <p className="text-gray-600 text-sm">Monitor and manage all organizations, branches, and operations</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const isPositive = kpi.change.startsWith('+');
          
          return (
            <div 
              key={index} 
              className={`bg-white rounded-2xl p-6 shadow-sm border ${
                kpi.urgent ? 'border-red-300 ring-2 ring-red-100' : 'border-gray-100'
              } hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${kpi.color}-50`}>
                  <Icon className={`w-6 h-6 text-${kpi.color}-500`} />
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${
                  isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}>
                  {kpi.change}
                </span>
              </div>
              <div className="text-3xl font-bold text-black mb-1">{kpi.value}</div>
              <div className="text-sm text-gray-600">{kpi.label}</div>
              {kpi.subtext && (
                <div className="text-xs text-gray-500 mt-2">{kpi.subtext}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Revenue Analytics */}
        <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-black mb-1">Revenue by Branch</h2>
              <p className="text-sm text-gray-600">Current month performance</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" onClick={handleManualRefresh}>
                <RefreshCw className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" onClick={handleDownloadRevenue}>
                <Download className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            {revenueData.map((item, index) => (
              <div key={index} className="group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.branch}</span>
                  <span className="text-sm font-bold text-black">₹{(item.revenue / 1000).toFixed(0)}K</span>
                </div>
                <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={`absolute inset-y-0 left-0 rounded-full transition-all ${
                      item.status === 'high' ? 'bg-green-500' :
                      item.status === 'medium' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Operations */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-black mb-1">Live Operations</h2>
              <p className="text-sm text-gray-600">Real-time metrics</p>
            </div>
            <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
          </div>

          <div className="space-y-4">
            {liveOperations.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${item.color}-50`}>
                      <Icon className={`w-5 h-5 text-${item.color}-500`} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                  </div>
                  <span className="text-xl font-bold text-black">{item.value}</span>
                </div>
              );
            })}
          </div>

          {/* System Alerts */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-black mb-3 text-sm">System Alerts</h3>
            <div className="space-y-3">
              {alerts.map((alert, index) => (
                <div key={index} className={`p-3 rounded-lg border ${
                  alert.type === 'critical' ? 'bg-red-50 border-red-200' :
                  alert.type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                  'bg-blue-50 border-blue-200'
                }`}>
                  <p className="text-xs font-medium text-gray-800">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Approval Queue */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-bold text-black mb-1">Pending Approvals</h2>
            <p className="text-sm text-gray-600">Requires your immediate attention</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors text-sm font-semibold">
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Requester</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Branch</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Amount</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Type</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Priority</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">SLA Timer</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingApprovals.map((approval, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <span className="text-sm font-medium text-black">{approval.id}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-gray-700">{approval.requester}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-gray-700">{approval.branch}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm font-semibold text-black">{approval.amount}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">
                      {approval.type}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      approval.priority === 'High' ? 'bg-red-50 text-red-600' :
                      approval.priority === 'Medium' ? 'bg-yellow-50 text-yellow-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {approval.priority}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <Clock className={`w-4 h-4 ${approval.status === 'urgent' ? 'text-red-500' : 'text-gray-400'}`} />
                      <span className={`text-sm font-medium ${approval.status === 'urgent' ? 'text-red-600' : 'text-gray-700'}`}>
                        {approval.sla}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600 transition-colors font-semibold"
                        onClick={() => handleApprove(approval.id)}
                      >
                        Approve
                      </button>
                      <button className="px-3 py-1.5 bg-red-500 text-white text-xs rounded-lg hover:bg-red-600 transition-colors font-semibold"
                        onClick={() => handleRejectClick(approval.id)}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-96">
            <h2 className="font-bold text-black mb-4">Reject Request</h2>
            <p className="text-gray-600 mb-4">Please provide a reason for rejecting the request:</p>
            <textarea
              className="w-full p-2 border border-gray-300 rounded-lg mb-4"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Enter reason here..."
            />
            <div className="flex justify-end">
              <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg mr-2"
                onClick={() => setShowRejectModal(null)}
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-red-500 text-white rounded-lg"
                onClick={handleRejectConfirm}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}