import React, { useState } from 'react';
import { useBranchAdmin } from '../../contexts/BranchAdminContext';
import { toast } from 'sonner';
import { Calendar, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

export default function AttendanceLeave() {
  const { leaveRequests, approveLeave, rejectLeave } = useBranchAdmin();
  const [activeTab, setActiveTab] = useState('requests');
  const [showRejectModal, setShowRejectModal] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const pendingRequests = leaveRequests.filter(r => r.status === 'Pending');

  const handleApprove = (id) => {
    approveLeave(id);
    toast.success('Leave request approved');
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    rejectLeave(showRejectModal, rejectReason);
    toast.success('Leave request rejected');
    setShowRejectModal(null);
    setRejectReason('');
  };

  const leaveTypeColors = {
    'Sick Leave': 'bg-red-50 text-red-700 border-red-200',
    'Casual Leave': 'bg-blue-50 text-blue-700 border-blue-200',
    'Earned Leave': 'bg-green-50 text-green-700 border-green-200'
  };

  const statusColors = {
    'Pending': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'Approved': 'bg-green-50 text-green-700 border-green-200',
    'Rejected': 'bg-red-50 text-red-700 border-red-200'
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">Attendance & Leave Management</h1>
        <p className="text-gray-600 text-sm">Manage employee attendance and leave requests</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl p-2 border border-gray-100 shadow-sm mb-6 inline-flex">
        <button
          onClick={() => setActiveTab('requests')}
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            activeTab === 'requests' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          Leave Requests ({pendingRequests.length})
        </button>
        <button
          onClick={() => setActiveTab('calendar')}
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            activeTab === 'calendar' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          Attendance Calendar
        </button>
      </div>

      {activeTab === 'requests' ? (
        <div className="space-y-4">
          {pendingRequests.map((request) => (
            <div key={request.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-bold text-black">{request.employeeName}</h3>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${leaveTypeColors[request.leaveType]}`}>
                      {request.leaveType}
                    </span>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${statusColors[request.status]}`}>
                      {request.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mb-3">
                    <div>
                      <span className="text-xs text-gray-500 block mb-1">Start Date</span>
                      <span className="text-sm font-semibold text-black">
                        {new Date(request.startDate).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block mb-1">End Date</span>
                      <span className="text-sm font-semibold text-black">
                        {new Date(request.endDate).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block mb-1">Duration</span>
                      <span className="text-sm font-semibold text-black">{request.days} days</span>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block mb-1">Leave Balance</span>
                      <span className="text-sm font-semibold text-black">{request.balance} days</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs text-gray-500 block mb-1">Reason</span>
                    <p className="text-sm text-gray-700">{request.reason}</p>
                  </div>
                </div>

                {request.status === 'Pending' && (
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => setShowRejectModal(request.id)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                    <button
                      onClick={() => handleApprove(request.id)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {pendingRequests.length === 0 && (
            <div className="bg-white rounded-2xl p-12 border border-gray-100 shadow-sm text-center">
              <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-bold text-black mb-2">No Pending Requests</h3>
              <p className="text-gray-600 text-sm">All leave requests have been processed</p>
            </div>
          )}

          {/* All Requests History */}
          <div className="mt-8">
            <h2 className="font-bold text-black mb-4">Request History</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">EMPLOYEE</th>
                      <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">TYPE</th>
                      <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">DATES</th>
                      <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">DAYS</th>
                      <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveRequests.map((request) => (
                      <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <span className="text-sm font-semibold text-black">{request.employeeName}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${leaveTypeColors[request.leaveType]}`}>
                            {request.leaveType}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-700">
                            {new Date(request.startDate).toLocaleDateString('en-IN')} - {new Date(request.endDate).toLocaleDateString('en-IN')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-700">{request.days}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${statusColors[request.status]}`}>
                            {request.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-bold text-black mb-2">Attendance Calendar</h3>
              <p className="text-gray-600 text-sm">Calendar view coming soon</p>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h2 className="font-bold text-black">Reject Leave Request</h2>
                  <p className="text-sm text-gray-600 mt-1">Provide a reason for rejection</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows="4"
                placeholder="Enter reason for rejection..."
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
                onClick={handleReject}
                className="flex items-center gap-2 px-5 py-2.5 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
              >
                <XCircle className="w-4 h-4" />
                Reject Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
