import React, { useState } from 'react';
import { useHR } from '../../contexts/HRContext';
import { toast } from 'sonner';
import { Calendar, Plus, CheckCircle, XCircle, Clock, Download } from 'lucide-react';

export default function LeaveManagement() {
  const { leaveRequests, approveLeave, rejectLeave, addLeaveRequest } = useHR();
  const [statusFilter, setStatusFilter] = useState('Pending');
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);

  const filteredRequests = leaveRequests.filter(req => statusFilter === 'All' || req.status === statusFilter);

  const handleApprove = (leave) => {
    approveLeave(leave.id, 'HR Manager');
    toast.success(`Leave approved for ${leave.empName}`);
  };

  const handleReject = (leave) => {
    rejectLeave(leave.id, 'Insufficient leave balance');
    toast.success(`Leave rejected for ${leave.empName}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'bg-green-50 text-green-700';
      case 'Rejected': return 'bg-red-50 text-red-700';
      case 'Pending': return 'bg-yellow-50 text-yellow-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Leave Management</h1>
          <p className="text-gray-600 text-sm">Approve and manage employee leave requests</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Pending</span>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-black">{leaveRequests.filter(r => r.status === 'Pending').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Approved</span>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">{leaveRequests.filter(r => r.status === 'Approved').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Rejected</span>
            <XCircle className="w-5 h-5 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-black">{leaveRequests.filter(r => r.status === 'Rejected').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Requests</span>
            <Calendar className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black">{leaveRequests.length}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-6">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
        >
          <option value="All">All Requests</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Employee</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Leave Type</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">From</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">To</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Days</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Reason</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredRequests.map((leave) => (
              <tr key={leave.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6">
                  <div>
                    <div className="text-sm font-semibold text-black">{leave.empName}</div>
                    <div className="text-xs text-gray-600">{leave.empId}</div>
                  </div>
                </td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{leave.leaveType}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{leave.fromDate}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{leave.toDate}</span></td>
                <td className="py-4 px-6"><span className="text-sm font-semibold text-black">{leave.days}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{leave.reason}</span></td>
                <td className="py-4 px-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(leave.status)}`}>
                    {leave.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  {leave.status === 'Pending' && (
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleApprove(leave)} className="p-1.5 bg-green-100 text-green-600 rounded hover:bg-green-200 transition-colors" title="Approve">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleReject(leave)} className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors" title="Reject">
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
