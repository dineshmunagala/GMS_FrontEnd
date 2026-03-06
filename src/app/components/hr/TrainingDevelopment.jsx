import React, { useState } from 'react';
import { useHR } from '../../contexts/HRContext';
import { toast } from 'sonner';
import { GraduationCap, Plus, Calendar, Users, DollarSign, Download } from 'lucide-react';

export default function TrainingDevelopment() {
  const { trainings, addTraining } = useHR();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'Technical',
    startDate: '',
    endDate: '',
    trainer: '',
    cost: '',
    location: ''
  });

  const handleSubmit = () => {
    if (!formData.title || !formData.startDate) {
      toast.error('Please fill all required fields');
      return;
    }
    addTraining({ ...formData, status: 'Scheduled', participants: [] });
    toast.success('Training program scheduled successfully');
    setShowModal(false);
    setFormData({ title: '', type: 'Technical', startDate: '', endDate: '', trainer: '', cost: '', location: '' });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-50 text-green-700';
      case 'Ongoing': return 'bg-blue-50 text-blue-700';
      case 'Scheduled': return 'bg-yellow-50 text-yellow-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Training & Development</h1>
          <p className="text-gray-600 text-sm">Schedule and track employee training programs</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold">
          <Plus className="w-5 h-5" />
          Schedule Training
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Programs</span>
            <GraduationCap className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black">{trainings.length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Ongoing</span>
            <Calendar className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">{trainings.filter(t => t.status === 'Ongoing').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Investment</span>
            <DollarSign className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-black">₹{(trainings.reduce((sum, t) => sum + t.cost, 0) / 1000).toFixed(0)}K</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Participants</span>
            <Users className="w-5 h-5 text-orange-500" />
          </div>
          <div className="text-3xl font-bold text-black">{trainings.reduce((sum, t) => sum + t.participants.length, 0)}</div>
        </div>
      </div>

      {/* Training Programs Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Program</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Type</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Duration</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Trainer</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Participants</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Cost</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {trainings.map((training) => (
              <tr key={training.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6">
                  <div>
                    <div className="text-sm font-semibold text-black">{training.title}</div>
                    <div className="text-xs text-gray-600">{training.startDate} - {training.endDate}</div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    training.type === 'Technical' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'
                  }`}>
                    {training.type}
                  </span>
                </td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{training.duration}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{training.trainer}</span></td>
                <td className="py-4 px-6"><span className="text-sm font-semibold text-black">{training.participants.length}</span></td>
                <td className="py-4 px-6"><span className="text-sm font-semibold text-black">₹{training.cost.toLocaleString()}</span></td>
                <td className="py-4 px-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(training.status)}`}>
                    {training.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Schedule Training Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Schedule Training Program</h2>
              <p className="text-sm text-gray-600 mt-1">Create new training or development program</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-2">TRAINING TITLE *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="e.g., Advanced Diagnostics Training"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">TYPE</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  >
                    <option value="Technical">Technical</option>
                    <option value="Soft Skills">Soft Skills</option>
                    <option value="Safety">Safety</option>
                    <option value="Compliance">Compliance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">TRAINER</label>
                  <input
                    type="text"
                    value={formData.trainer}
                    onChange={(e) => setFormData({...formData, trainer: e.target.value})}
                    placeholder="e.g., External - AutoTech"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">START DATE *</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">END DATE</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">COST (₹)</label>
                  <input
                    type="number"
                    value={formData.cost}
                    onChange={(e) => setFormData({...formData, cost: Number(e.target.value)})}
                    placeholder="e.g., 25000"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">LOCATION</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g., Mumbai Main Branch"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmit} className="px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors">
                Schedule Training
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
