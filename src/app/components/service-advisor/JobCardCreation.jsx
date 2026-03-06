import React, { useState } from 'react';
import { useServiceAdvisor } from '../../contexts/ServiceAdvisorContext';
import { toast } from 'sonner';
import { ClipboardList, Plus, Search, Eye, Upload, QrCode } from 'lucide-react';

export default function JobCardCreation() {
  const { jobCards, customers, addJobCard } = useServiceAdvisor();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    customerId: '',
    customerName: '',
    vehicle: '',
    complaints: '',
    odometer: '',
    priority: 'Normal',
    technician: '',
    serviceAdvisor: 'Current User'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.customerId || !formData.complaints) {
      toast.error('Please fill all required fields');
      return;
    }

    const newJobCard = addJobCard({
      ...formData,
      complaints: formData.complaints.split(',').map(c => c.trim())
    });
    toast.success(`Job Card ${newJobCard.id} created successfully! QR code generated.`);
    setShowModal(false);
    setFormData({ customerId: '', customerName: '', vehicle: '', complaints: '', odometer: '', priority: 'Normal', technician: '', serviceAdvisor: 'Current User' });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'VIP': return 'bg-purple-50 text-purple-700';
      case 'Urgent': return 'bg-red-50 text-red-700';
      case 'High': return 'bg-orange-50 text-orange-700';
      default: return 'bg-blue-50 text-blue-700';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Job Card Creation</h1>
          <p className="text-gray-600 text-sm">Create and manage job cards</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold">
          <Plus className="w-5 h-5" />
          Create Job Card
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">Total Job Cards</span>
          <div className="text-3xl font-bold text-black mt-2">{jobCards.length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">In Progress</span>
          <div className="text-3xl font-bold text-black mt-2">{jobCards.filter(j => j.status === 'In-Progress').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">VIP Priority</span>
          <div className="text-3xl font-bold text-black mt-2">{jobCards.filter(j => j.priority === 'VIP').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">Completed Today</span>
          <div className="text-3xl font-bold text-black mt-2">{jobCards.filter(j => j.status === 'Completed').length}</div>
        </div>
      </div>

      {/* Job Cards Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Job Card ID</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Customer</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Vehicle</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Priority</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Progress</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {jobCards.map((jc) => (
              <tr key={jc.id} className="hover:bg-gray-50">
                <td className="py-4 px-6"><span className="text-sm font-mono text-black">{jc.id}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{jc.customerName}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{jc.vehicle}</span></td>
                <td className="py-4 px-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(jc.priority)}`}>
                    {jc.priority}
                  </span>
                </td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{jc.status}</span></td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: `${jc.progress}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-black">{jc.progress}%</span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <button className="p-1.5 hover:bg-gray-100 rounded">
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Create Job Card</h2>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-2">CUSTOMER *</label>
                    <select
                      value={formData.customerId}
                      onChange={(e) => {
                        const customer = customers.find(c => c.id === e.target.value);
                        setFormData({
                          ...formData,
                          customerId: e.target.value,
                          customerName: customer?.name || '',
                          vehicle: customer?.vehicles[0] ? `${customer.vehicles[0].model} - ${customer.vehicles[0].regNo}` : ''
                        });
                      }}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                    >
                      <option value="">Select customer</option>
                      {customers.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-2">ODOMETER READING</label>
                    <input
                      type="number"
                      value={formData.odometer}
                      onChange={(e) => setFormData({...formData, odometer: e.target.value})}
                      placeholder="e.g., 45000"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-2">PRIORITY</label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({...formData, priority: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                    >
                      <option value="Normal">Normal</option>
                      <option value="High">High</option>
                      <option value="Urgent">Urgent</option>
                      <option value="VIP">VIP</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-2">TECHNICIAN</label>
                    <select
                      value={formData.technician}
                      onChange={(e) => setFormData({...formData, technician: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                    >
                      <option value="">Auto-assign</option>
                      <option value="Rajesh Kumar">Rajesh Kumar</option>
                      <option value="Vikram Singh">Vikram Singh</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">CUSTOMER COMPLAINTS *</label>
                  <textarea
                    value={formData.complaints}
                    onChange={(e) => setFormData({...formData, complaints: e.target.value})}
                    placeholder="Enter complaints separated by commas"
                    rows="3"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">VEHICLE CONDITION PHOTOS</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#C5FF4D] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Click to upload photos</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
                <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-900">
                  Create Job Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
