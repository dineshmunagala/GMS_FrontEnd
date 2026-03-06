import React, { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { Plus, ClipboardList, Wrench, Search, TrendingUp } from 'lucide-react';

export default function ServiceJobCards() {
  const { services, jobCards, addService, addJobCard, updateJobCard } = useAdmin();
  const [activeView, setActiveView] = useState('jobcards');
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [showJobCardForm, setShowJobCardForm] = useState(false);

  const [serviceForm, setServiceForm] = useState({
    name: '', category: '', price: 0, duration: '', quality: 0
  });

  const [jobCardForm, setJobCardForm] = useState({
    customer: '', service: '', branch: '', technician: '', status: 'Pending', progress: 0
  });

  const handleServiceSubmit = (e) => {
    e.preventDefault();
    addService(serviceForm);
    setServiceForm({ name: '', category: '', price: 0, duration: '', quality: 0 });
    setShowServiceForm(false);
  };

  const handleJobCardSubmit = (e) => {
    e.preventDefault();
    addJobCard(jobCardForm);
    setJobCardForm({ customer: '', service: '', branch: '', technician: '', status: 'Pending', progress: 0 });
    setShowJobCardForm(false);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-black mb-2">Service & Job Cards</h1>
          <p className="text-gray-600 text-sm">Define services, monitor job cards, and track service quality</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowServiceForm(true)} className="flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] font-semibold shadow-lg">
            <Plus className="w-5 h-5" />
            Add Service
          </button>
          <button onClick={() => setShowJobCardForm(true)} className="flex items-center gap-2 px-6 py-3 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] font-semibold shadow-lg">
            <ClipboardList className="w-5 h-5" />
            Create Job Card
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mb-4">
            <Wrench className="w-6 h-6 text-yellow-600" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{services.length}</div>
          <div className="text-sm text-gray-600">Total Services</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <ClipboardList className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{jobCards.length}</div>
          <div className="text-sm text-gray-600">Total Job Cards</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{jobCards.filter(jc => jc.status === 'In Progress').length}</div>
          <div className="text-sm text-gray-600">In Progress</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <ClipboardList className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{(services.reduce((sum, s) => sum + s.quality, 0) / services.length).toFixed(0)}%</div>
          <div className="text-sm text-gray-600">Avg Quality</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button onClick={() => setActiveView('jobcards')} className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeView === 'jobcards' ? 'bg-[#2563EB] text-white' : 'bg-white text-gray-700 border border-gray-200'}`}>
          Job Cards
        </button>
        <button onClick={() => setActiveView('services')} className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeView === 'services' ? 'bg-[#2563EB] text-white' : 'bg-white text-gray-700 border border-gray-200'}`}>
          Services
        </button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {activeView === 'jobcards' ? (
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Job Card ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Service</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Branch</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Technician</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Progress</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {jobCards.map(jc => (
                <tr key={jc.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-black">{jc.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{jc.customer}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{jc.service}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{jc.branch}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{jc.technician}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                        <div className={`h-full rounded-full ${jc.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${jc.progress}%` }} />
                      </div>
                      <span className="text-sm font-semibold">{jc.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${jc.status === 'Completed' ? 'bg-green-50 text-green-700' : jc.status === 'In Progress' ? 'bg-blue-50 text-blue-700' : 'bg-gray-50 text-gray-700'}`}>
                      {jc.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Service Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Price</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Duration</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Quality</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {services.map(service => (
                <tr key={service.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-black">{service.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{service.category}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-black">₹{service.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{service.duration}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                        <div className={`h-full rounded-full ${service.quality >= 95 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${service.quality}%` }} />
                      </div>
                      <span className="text-sm font-semibold">{service.quality}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Service Form Modal */}
      {showServiceForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Add New Service</h2>
            </div>
            <form onSubmit={handleServiceSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Service Name</label>
                  <input type="text" value={serviceForm.name} onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Category</label>
                  <select value={serviceForm.category} onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]">
                    <option value="">Select Category</option>
                    <option>Maintenance</option>
                    <option>Repair</option>
                    <option>Inspection</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Price (₹)</label>
                  <input type="number" value={serviceForm.price} onChange={(e) => setServiceForm({ ...serviceForm, price: parseInt(e.target.value) })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Duration</label>
                  <input type="text" value={serviceForm.duration} onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" placeholder="e.g., 2 hours" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Quality Score (%)</label>
                  <input type="number" min="0" max="100" value={serviceForm.quality} onChange={(e) => setServiceForm({ ...serviceForm, quality: parseInt(e.target.value) })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                <button type="button" onClick={() => setShowServiceForm(false)} className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-[#2563EB] text-white rounded-lg font-medium hover:bg-[#1D4ED8]">Add Service</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Job Card Form Modal */}
      {showJobCardForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Create Job Card</h2>
            </div>
            <form onSubmit={handleJobCardSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Customer</label>
                  <input type="text" value={jobCardForm.customer} onChange={(e) => setJobCardForm({ ...jobCardForm, customer: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Service</label>
                  <select value={jobCardForm.service} onChange={(e) => setJobCardForm({ ...jobCardForm, service: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]">
                    <option value="">Select Service</option>
                    {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Branch</label>
                  <input type="text" value={jobCardForm.branch} onChange={(e) => setJobCardForm({ ...jobCardForm, branch: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Technician</label>
                  <input type="text" value={jobCardForm.technician} onChange={(e) => setJobCardForm({ ...jobCardForm, technician: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                <button type="button" onClick={() => setShowJobCardForm(false)} className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-[#2563EB] text-white rounded-lg font-medium hover:bg-[#1D4ED8]">Create Job Card</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}