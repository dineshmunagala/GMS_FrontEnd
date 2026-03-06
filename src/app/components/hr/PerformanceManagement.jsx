import React, { useState } from 'react';
import { useHR } from '../../contexts/HRContext';
import { toast } from 'sonner';
import { TrendingUp, Plus, Star, Download, Eye } from 'lucide-react';

export default function PerformanceManagement() {
  const { appraisals, addAppraisal, updateAppraisal, employees } = useHR();
  const [showModal, setShowModal] = useState(false);
  const [viewingAppraisal, setViewingAppraisal] = useState(null);

  const pendingCount = appraisals.filter(a => a.status === 'Pending').length;
  const completedCount = appraisals.filter(a => a.status === 'Completed').length;
  const avgScore = (appraisals.filter(a => a.overallScore).reduce((sum, a) => sum + a.overallScore, 0) / appraisals.filter(a => a.overallScore).length).toFixed(2);

  const handleStartAppraisal = () => {
    toast.success('Performance appraisal cycle started');
    setShowModal(false);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Performance Management</h1>
          <p className="text-gray-600 text-sm">Manage employee appraisals and KPIs</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold">
          <Plus className="w-5 h-5" />
          Start Appraisal Cycle
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Pending Reviews</span>
            <TrendingUp className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-black">{pendingCount}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Completed</span>
            <Star className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">{completedCount}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Average Score</span>
            <Star className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black">{avgScore}</div>
        </div>
      </div>

      {/* Appraisals Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Employee</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Cycle</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Review Date</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Overall Score</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Reviewer</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {appraisals.map((appraisal) => (
              <tr key={appraisal.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6">
                  <div>
                    <div className="text-sm font-semibold text-black">{appraisal.empName}</div>
                    <div className="text-xs text-gray-600">{appraisal.empId}</div>
                  </div>
                </td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{appraisal.cycle}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{appraisal.reviewDate || 'Not scheduled'}</span></td>
                <td className="py-4 px-6">
                  {appraisal.overallScore ? (
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-black">{appraisal.overallScore}</span>
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    </div>
                  ) : (
                    <span className="text-sm text-gray-500">-</span>
                  )}
                </td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{appraisal.reviewer}</span></td>
                <td className="py-4 px-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    appraisal.status === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                  }`}>
                    {appraisal.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <button onClick={() => setViewingAppraisal(appraisal)} className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Appraisal Modal */}
      {viewingAppraisal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Performance Scorecard</h2>
              <p className="text-sm text-gray-600 mt-1">{viewingAppraisal.empName} • {viewingAppraisal.cycle}</p>
            </div>
            <div className="p-6 space-y-4">
              {viewingAppraisal.ratings && Object.entries(viewingAppraisal.ratings).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-black">{key}</span>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map(i => (
                      <Star key={i} className={`w-5 h-5 ${i <= value ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t border-gray-200">
                <span className="text-sm font-semibold text-gray-700">Overall Score:</span>
                <span className="text-2xl font-bold text-black ml-2">{viewingAppraisal.overallScore}</span>
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 inline ml-1" />
              </div>
              {viewingAppraisal.comments && (
                <div className="pt-4 border-t border-gray-200">
                  <span className="text-sm font-semibold text-gray-700 block mb-2">Comments:</span>
                  <p className="text-sm text-gray-600">{viewingAppraisal.comments}</p>
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button onClick={() => setViewingAppraisal(null)} className="px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
