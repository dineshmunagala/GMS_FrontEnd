import React, { useState } from 'react';
import { useHR } from '../../contexts/HRContext';
import { toast } from 'sonner';
import { AlertCircle, Plus, Clock, CheckCircle, XCircle, LogOut, Download } from 'lucide-react';

export default function GrievanceExit() {
  const { grievances, addGrievance, updateGrievance } = useHR();
  const [activeTab, setActiveTab] = useState('grievances');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    empId: '',
    empName: '',
    category: 'Work Environment',
    severity: 'Low',
    description: ''
  });

  const handleSubmitGrievance = () => {
    if (!formData.empId || !formData.description) {
      toast.error('Please fill all required fields');
      return;
    }
    addGrievance(formData);
    toast.success('Grievance filed successfully');
    setShowModal(false);
    setFormData({ empId: '', empName: '', category: 'Work Environment', severity: 'Low', description: '' });
  };

  const handleResolve = (grv) => {
    updateGrievance(grv.id, { status: 'Resolved', resolution: 'Issue resolved by HR team' });
    toast.success('Grievance marked as resolved');
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'bg-red-50 text-red-700';
      case 'Medium': return 'bg-yellow-50 text-yellow-700';
      case 'Low': return 'bg-blue-50 text-blue-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return 'bg-green-50 text-green-700';
      case 'Under Investigation': return 'bg-yellow-50 text-yellow-700';
      case 'Pending': return 'bg-orange-50 text-orange-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Grievance & Exit Management</h1>
          <p className="text-gray-600 text-sm">Handle employee grievances and process exits</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold">
          <Plus className="w-5 h-5" />
          File Grievance
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl p-2 border border-gray-100 shadow-sm mb-6 inline-flex gap-2">
        <button
          onClick={() => setActiveTab('grievances')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'grievances' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Grievances
        </button>
        <button
          onClick={() => setActiveTab('exit')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'exit' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Exit Management
        </button>
      </div>

      {activeTab === 'grievances' ? (
        <>
          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Grievances</span>
                <AlertCircle className="w-5 h-5 text-blue-500" />
              </div>
              <div className="text-3xl font-bold text-black">{grievances.length}</div>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Pending</span>
                <Clock className="w-5 h-5 text-yellow-500" />
              </div>
              <div className="text-3xl font-bold text-black">{grievances.filter(g => g.status === 'Pending').length}</div>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">High Severity</span>
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
              <div className="text-3xl font-bold text-black">{grievances.filter(g => g.severity === 'High' && g.status !== 'Resolved').length}</div>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Resolved</span>
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-3xl font-bold text-black">{grievances.filter(g => g.status === 'Resolved').length}</div>
            </div>
          </div>

          {/* Grievances Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">ID</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Employee</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Category</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Severity</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Filed On</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">SLA</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {grievances.map((grv) => (
                  <tr key={grv.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6"><span className="text-sm font-mono text-gray-700">{grv.id}</span></td>
                    <td className="py-4 px-6">
                      <div>
                        <div className="text-sm font-semibold text-black">{grv.empName}</div>
                        <div className="text-xs text-gray-600">{grv.empId}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6"><span className="text-sm text-gray-700">{grv.category}</span></td>
                    <td className="py-4 px-6">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(grv.severity)}`}>
                        {grv.severity}
                      </span>
                    </td>
                    <td className="py-4 px-6"><span className="text-sm text-gray-700">{grv.filedOn}</span></td>
                    <td className="py-4 px-6">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(grv.status)}`}>
                        {grv.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-xs">
                        <span className="text-gray-600">{grv.sla}</span>
                        {grv.daysElapsed > parseInt(grv.sla) && grv.status !== 'Resolved' && (
                          <div className="text-red-600 font-semibold">Overdue by {grv.daysElapsed - parseInt(grv.sla)} days</div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {grv.status !== 'Resolved' && (
                        <button onClick={() => handleResolve(grv)} className="p-1.5 bg-green-100 text-green-600 rounded hover:bg-green-200 transition-colors" title="Mark Resolved">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-xl p-12 border border-gray-100 shadow-sm text-center">
          <LogOut className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="font-bold text-black mb-2">Exit Management</h3>
          <p className="text-sm text-gray-600 mb-6">
            Process employee resignations, conduct exit interviews, generate relieving letters,<br />
            and manage final settlement calculations.
          </p>
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <button className="p-4 border border-gray-200 rounded-lg hover:border-[#C5FF4D] hover:bg-gray-50 transition-all">
              <div className="text-sm font-semibold text-black mb-1">Exit Interview</div>
              <div className="text-xs text-gray-600">Conduct exit interview</div>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:border-[#C5FF4D] hover:bg-gray-50 transition-all">
              <div className="text-sm font-semibold text-black mb-1">Final Settlement</div>
              <div className="text-xs text-gray-600">Calculate settlement</div>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:border-[#C5FF4D] hover:bg-gray-50 transition-all">
              <div className="text-sm font-semibold text-black mb-1">Generate Letter</div>
              <div className="text-xs text-gray-600">Relieving & Experience</div>
            </button>
          </div>
        </div>
      )}

      {/* File Grievance Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">File Grievance</h2>
              <p className="text-sm text-gray-600 mt-1">Submit a formal grievance for investigation</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">EMPLOYEE ID *</label>
                  <input
                    type="text"
                    value={formData.empId}
                    onChange={(e) => setFormData({...formData, empId: e.target.value})}
                    placeholder="e.g., EMP/MUM/2024/0001"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">EMPLOYEE NAME *</label>
                  <input
                    type="text"
                    value={formData.empName}
                    onChange={(e) => setFormData({...formData, empName: e.target.value})}
                    placeholder="e.g., Rajesh Kumar"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">CATEGORY *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  >
                    <option value="Work Environment">Work Environment</option>
                    <option value="Workplace Harassment">Workplace Harassment</option>
                    <option value="Salary Related">Salary Related</option>
                    <option value="Leave Related">Leave Related</option>
                    <option value="Manager Conflict">Manager Conflict</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">SEVERITY *</label>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({...formData, severity: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">DESCRIPTION *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe the grievance in detail..."
                  rows="4"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmitGrievance} className="px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors">
                File Grievance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
