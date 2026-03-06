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
  RefreshCw,
  Eye,
  CheckCircle,
  XCircle,
  ExternalLink
} from 'lucide-react';

export default function InteractiveDashboardHome({ onNavigate }) {
  const { stats, branches, approvals, approveRequest, rejectRequest } = useDashboard();
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [showRejectModal, setShowRejectModal] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [selectedKPI, setSelectedKPI] = useState(null);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setLastRefresh(new Date());
      }, 30000); // 30 seconds
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const handleManualRefresh = () => {
    setLastRefresh(new Date());
    toast.success('Dashboard refreshed', {
      description: `Last updated: ${new Date().toLocaleTimeString()}`
    });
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
    approveRequest(id);
    toast.success('Request approved successfully');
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

  const handleKPIClick = (kpi) => {
    setSelectedKPI(kpi);
    toast.info(`Viewing ${kpi.label}`, {
      description: 'Click the card again to navigate to detailed view'
    });
    
    // Navigate to relevant section
    if (kpi.navigationTarget) {
      setTimeout(() => {
        onNavigate?.(kpi.navigationTarget);
      }, 1000);
    }
  };

  const kpiData = [
    { 
      label: 'Total Organizations', 
      value: stats.totalOrganizations, 
      icon: Building2, 
      change: '+2', 
      color: 'blue',
      navigationTarget: 'organizations',
      details: 'Active organizations across all regions'
    },
    { 
      label: 'Total Branches', 
      value: stats.totalBranches, 
      icon: GitBranch, 
      change: '+8', 
      color: 'purple', 
      subtext: `${stats.activeBranches} Active / ${stats.totalBranches - stats.activeBranches} Inactive`,
      navigationTarget: 'branches',
      details: 'Branch locations worldwide'
    },
    { 
      label: 'Total Employees', 
      value: stats.totalEmployees.toLocaleString(), 
      icon: Users, 
      change: '+24', 
      color: 'green',
      navigationTarget: 'users',
      details: 'Employees across all branches'
    },
    { 
      label: 'Total Customers', 
      value: stats.totalCustomers.toLocaleString(), 
      icon: UserCheck, 
      change: '+234', 
      color: 'indigo',
      details: 'Registered customers'
    },
    { 
      label: 'Active Job Cards', 
      value: stats.activeJobs, 
      icon: ClipboardList, 
      change: '-5', 
      color: 'orange',
      details: 'Currently in progress'
    },
    { 
      label: 'MTD Revenue', 
      value: `₹${(stats.mtdRevenue / 100000).toFixed(1)}L`, 
      icon: IndianRupee, 
      change: '+12%', 
      color: 'green',
      details: 'Month-to-date revenue'
    },
    { 
      label: 'Pending Approvals', 
      value: stats.pendingApprovals, 
      icon: AlertCircle, 
      change: '+7', 
      color: 'red', 
      urgent: stats.pendingApprovals > 0,
      navigationTarget: 'approvals',
      details: 'Requires immediate attention'
    },
    { 
      label: 'System Health', 
      value: `${stats.systemHealth}%`, 
      icon: Activity, 
      change: 'Stable', 
      color: 'green',
      navigationTarget: 'system',
      details: 'All systems operational'
    }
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

  const pendingApprovalsList = approvals
    .filter(a => a.status === 'Pending')
    .slice(0, 5)
    .map(approval => ({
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
    { type: 'critical', message: 'Database backup failed at Chennai Marina branch', time: '5 mins ago', action: 'Investigate' },
    { type: 'warning', message: 'High API latency detected in North Region', time: '12 mins ago', action: 'Monitor' },
    { type: 'info', message: 'New branch registration: Jaipur Pink City', time: '1 hour ago', action: 'Review' }
  ];

  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));

  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-black mb-2">Super Admin Dashboard</h1>
          <p className="text-gray-600 text-sm">Monitor and manage all organizations, branches, and operations</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleAutoRefresh}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all text-sm font-semibold ${
              autoRefresh 
                ? 'border-green-500 bg-green-50 text-green-700' 
                : 'border-gray-300 bg-white text-gray-700'
            }`}
          >
            <Activity className="w-4 h-4" />
            {autoRefresh ? 'Auto-Refresh ON' : 'Auto-Refresh OFF'}
          </button>
          <button
            onClick={handleManualRefresh}
            className="flex items-center gap-2 px-4 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors text-sm font-semibold"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh Now
          </button>
        </div>
      </div>

      {/* KPI Cards Grid - Now Interactive */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const isPositive = kpi.change.startsWith('+');
          
          return (
            <button
              key={index}
              onClick={() => handleKPIClick(kpi)}
              className={`bg-white rounded-2xl p-6 shadow-sm border text-left ${
                kpi.urgent ? 'border-red-300 ring-2 ring-red-100' : 'border-gray-100'
              } hover:shadow-lg hover:scale-105 transition-all cursor-pointer group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${kpi.color}-50 group-hover:bg-${kpi.color}-100 transition-colors`}>
                  <Icon className={`w-6 h-6 text-${kpi.color}-500`} />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {kpi.change}
                  </span>
                  {kpi.navigationTarget && (
                    <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-gray-600" />
                  )}
                </div>
              </div>
              <div className="text-3xl font-bold text-black mb-1">{kpi.value}</div>
              <div className="text-sm text-gray-600 mb-1">{kpi.label}</div>
              {kpi.subtext && (
                <div className="text-xs text-gray-500 mt-2">{kpi.subtext}</div>
              )}
              <div className="text-xs text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {kpi.details}
              </div>
            </button>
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
              <button 
                onClick={handleManualRefresh}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Refresh data"
              >
                <RefreshCw className="w-4 h-4 text-gray-600" />
              </button>
              <button 
                onClick={handleDownloadRevenue}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Download report"
              >
                <Download className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            {revenueData.map((item, index) => (
              <div key={index} className="group cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="font-semibold text-black">{item.branch}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-black">₹{(item.revenue / 100000).toFixed(1)}L</span>
                    <span className={`text-xs px-2 py-1 rounded font-semibold ${
                      item.status === 'high' ? 'bg-green-50 text-green-700' :
                      item.status === 'medium' ? 'bg-blue-50 text-blue-700' :
                      'bg-gray-50 text-gray-700'
                    }`}>
                      {item.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.status === 'high' ? 'bg-green-500' :
                      item.status === 'medium' ? 'bg-blue-500' :
                      'bg-gray-400'
                    }`}
                    style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => onNavigate?.('branches')}
            className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all font-semibold text-sm"
          >
            View All Branches
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Live Operations */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold text-black mb-1">Live Operations</h2>
          <p className="text-sm text-gray-600 mb-6">Real-time activity monitoring</p>
          
          <div className="space-y-4">
            {liveOperations.map((op, index) => {
              const Icon = op.icon;
              return (
                <div key={index} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 bg-${op.color}-50 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className={`w-5 h-5 text-${op.color}-500`} />
                      </div>
                      <div className="text-sm font-medium text-gray-700">{op.label}</div>
                    </div>
                    <div className="text-2xl font-bold text-black">{op.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-gray-900">Last Updated</div>
                <div className="text-xs text-gray-600 mt-1">{lastRefresh.toLocaleTimeString()}</div>
              </div>
              <Activity className={`w-5 h-5 ${autoRefresh ? 'text-green-500 animate-pulse' : 'text-gray-400'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Pending Approvals & Alerts */}
      <div className="grid grid-cols-2 gap-6">
        {/* Pending Approvals */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-black mb-1">Quick Approvals</h2>
              <p className="text-sm text-gray-600">{pendingApprovalsList.length} pending requests</p>
            </div>
            <button
              onClick={() => onNavigate?.('approvals')}
              className="text-sm font-semibold text-black hover:text-gray-700 flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {pendingApprovalsList.map((approval) => (
              <div key={approval.id} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-black text-sm">{approval.requester}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        approval.priority === 'High' ? 'bg-red-50 text-red-700' :
                        approval.priority === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                        'bg-gray-50 text-gray-700'
                      }`}>
                        {approval.priority}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600">{approval.branch}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-black">{approval.amount}</div>
                    <div className="text-xs text-gray-500">{approval.type}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleRejectClick(approval.id)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm font-semibold"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                  <button
                    onClick={() => handleApprove(approval.id)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm font-semibold"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </button>
                </div>
              </div>
            ))}

            {pendingApprovalsList.length === 0 && (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-600 text-sm">No pending approvals</p>
              </div>
            )}
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-black mb-1">System Alerts</h2>
              <p className="text-sm text-gray-600">{alerts.length} active alerts</p>
            </div>
          </div>

          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-xl border-l-4 ${
                  alert.type === 'critical' ? 'bg-red-50 border-red-500' :
                  alert.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                  'bg-blue-50 border-blue-500'
                } hover:shadow-md transition-shadow cursor-pointer group`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-black mb-1">{alert.message}</div>
                    <div className="text-xs text-gray-600">{alert.time}</div>
                  </div>
                  <AlertCircle className={`w-5 h-5 ${
                    alert.type === 'critical' ? 'text-red-500' :
                    alert.type === 'warning' ? 'text-yellow-500' :
                    'text-blue-500'
                  }`} />
                </div>
                <button className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${
                  alert.type === 'critical' ? 'bg-red-600 text-white hover:bg-red-700' :
                  alert.type === 'warning' ? 'bg-yellow-600 text-white hover:bg-yellow-700' :
                  'bg-blue-600 text-white hover:bg-blue-700'
                } transition-colors`}>
                  {alert.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h2 className="font-bold text-black">Reject Request</h2>
                  <p className="text-sm text-gray-600 mt-1">Provide a reason for rejection</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows="4"
                placeholder="Enter detailed reason..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => {
                  setShowRejectModal(null);
                  setRejectReason('');
                }}
                className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRejectConfirm}
                className="flex items-center gap-2 px-5 py-2.5 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
              >
                <XCircle className="w-4 h-4" />
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}