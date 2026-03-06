import React, { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { Plus, Users, Calendar, Search, Filter, Download, Phone, Mail } from 'lucide-react';

export default function CustomerAppointments() {
  const { customers, appointments, branches, addCustomer, addAppointment, updateAppointment, cancelAppointment } = useAdmin();
  const [activeView, setActiveView] = useState('customers');
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [customerForm, setCustomerForm] = useState({
    name: '', vehicle: '', phone: '', email: '', status: 'Active'
  });

  const [appointmentForm, setAppointmentForm] = useState({
    customerId: '', customerName: '', branch: '', service: '', date: '', time: '', status: 'Scheduled'
  });

  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    addCustomer({ ...customerForm, appointments: 0, lastVisit: new Date().toISOString().split('T')[0] });
    setCustomerForm({ name: '', vehicle: '', phone: '', email: '', status: 'Active' });
    setShowCustomerForm(false);
  };

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    addAppointment(appointmentForm);
    setAppointmentForm({ customerId: '', customerName: '', branch: '', service: '', date: '', time: '', status: 'Scheduled' });
    setShowAppointmentForm(false);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-black mb-2">Customer & Appointments</h1>
          <p className="text-gray-600 text-sm">Customer database, multi-branch booking, send notifications</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowCustomerForm(true)} className="flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] font-semibold shadow-lg">
            <Plus className="w-5 h-5" />
            Add Customer
          </button>
          <button onClick={() => setShowAppointmentForm(true)} className="flex items-center gap-2 px-6 py-3 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] font-semibold shadow-lg">
            <Calendar className="w-5 h-5" />
            Book Appointment
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-pink-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{customers.length}</div>
          <div className="text-sm text-gray-600">Total Customers</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <Calendar className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{appointments.length}</div>
          <div className="text-sm text-gray-600">Total Appointments</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <Calendar className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{appointments.filter(a => a.status === 'Scheduled').length}</div>
          <div className="text-sm text-gray-600">Scheduled</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <Calendar className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{appointments.filter(a => a.status === 'Completed').length}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button onClick={() => setActiveView('customers')} className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeView === 'customers' ? 'bg-[#2563EB] text-white' : 'bg-white text-gray-700 border border-gray-200'}`}>
          Customers
        </button>
        <button onClick={() => setActiveView('appointments')} className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeView === 'appointments' ? 'bg-[#2563EB] text-white' : 'bg-white text-gray-700 border border-gray-200'}`}>
          Appointments
        </button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder={`Search ${activeView}...`} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm hover:bg-gray-100">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        {activeView === 'customers' ? (
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Vehicle</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Contact</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Appointments</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Last Visit</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customers.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())).map(customer => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-black">{customer.name}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{customer.vehicle}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Phone className="w-3 h-3" />
                        {customer.phone}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Mail className="w-3 h-3" />
                        {customer.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-black">{customer.appointments}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{customer.lastVisit}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700">{customer.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Branch</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Service</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date & Time</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {appointments.map(apt => (
                <tr key={apt.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-black">{apt.customerName}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{apt.branch}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{apt.service}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{apt.date} at {apt.time}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${apt.status === 'Scheduled' ? 'bg-blue-50 text-blue-700' : apt.status === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {apt.status === 'Scheduled' && (
                      <button onClick={() => cancelAppointment(apt.id)} className="text-sm text-red-600 hover:text-red-700 font-semibold">
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Customer Form Modal */}
      {showCustomerForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Add New Customer</h2>
            </div>
            <form onSubmit={handleCustomerSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Name</label>
                  <input type="text" value={customerForm.name} onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Vehicle</label>
                  <input type="text" value={customerForm.vehicle} onChange={(e) => setCustomerForm({ ...customerForm, vehicle: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Phone</label>
                  <input type="tel" value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Email</label>
                  <input type="email" value={customerForm.email} onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                <button type="button" onClick={() => setShowCustomerForm(false)} className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-[#2563EB] text-white rounded-lg font-medium hover:bg-[#1D4ED8]">Add Customer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Appointment Form Modal */}
      {showAppointmentForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Book Appointment</h2>
            </div>
            <form onSubmit={handleAppointmentSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Customer</label>
                  <select value={appointmentForm.customerName} onChange={(e) => setAppointmentForm({ ...appointmentForm, customerName: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]">
                    <option value="">Select Customer</option>
                    {customers.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Branch</label>
                  <select value={appointmentForm.branch} onChange={(e) => setAppointmentForm({ ...appointmentForm, branch: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]">
                    <option value="">Select Branch</option>
                    {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Service</label>
                  <input type="text" value={appointmentForm.service} onChange={(e) => setAppointmentForm({ ...appointmentForm, service: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" placeholder="e.g., General Service" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Date</label>
                  <input type="date" value={appointmentForm.date} onChange={(e) => setAppointmentForm({ ...appointmentForm, date: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Time</label>
                  <input type="time" value={appointmentForm.time} onChange={(e) => setAppointmentForm({ ...appointmentForm, time: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                <button type="button" onClick={() => setShowAppointmentForm(false)} className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-[#2563EB] text-white rounded-lg font-medium hover:bg-[#1D4ED8]">Book Appointment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}