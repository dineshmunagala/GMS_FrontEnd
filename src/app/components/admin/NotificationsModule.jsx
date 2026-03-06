import React, { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { Plus, Bell, Send, MessageSquare } from 'lucide-react';

export default function NotificationsModule() {
  const { notifications, sendNotification, markNotificationRead } = useAdmin();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: '', customer: '', message: '', status: 'Unread'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    sendNotification(formData);
    setFormData({ type: '', customer: '', message: '', status: 'Unread' });
    setShowForm(false);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-black mb-2">Notifications</h1>
          <p className="text-gray-600 text-sm">Service reminders, follow-ups, and updates</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 font-semibold shadow-lg">
          <Plus className="w-5 h-5" />
          Send Notification
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-4">
            <Bell className="w-6 h-6 text-cyan-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{notifications.length}</div>
          <div className="text-sm text-gray-600">Total Notifications</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <Send className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{notifications.filter(n => n.status === 'Sent').length}</div>
          <div className="text-sm text-gray-600">Sent</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <MessageSquare className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{notifications.filter(n => n.status === 'Unread').length}</div>
          <div className="text-sm text-gray-600">Unread</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Message</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {notifications.map(notif => (
              <tr key={notif.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    notif.type === 'Service Reminder' ? 'bg-blue-50 text-blue-700' :
                    notif.type === 'Follow-up' ? 'bg-green-50 text-green-700' :
                    'bg-purple-50 text-purple-700'
                  }`}>
                    {notif.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{notif.customer || 'System'}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{notif.message}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{notif.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    notif.status === 'Read' ? 'bg-gray-50 text-gray-700' :
                    notif.status === 'Sent' ? 'bg-green-50 text-green-700' :
                    'bg-yellow-50 text-yellow-700'
                  }`}>
                    {notif.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {notif.status === 'Unread' && (
                    <button onClick={() => markNotificationRead(notif.id)} className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
                      Mark Read
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Send Notification</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Type</label>
                  <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]">
                    <option value="">Select Type</option>
                    <option>Service Reminder</option>
                    <option>Follow-up</option>
                    <option>Update</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Customer (Optional)</label>
                  <input type="text" value={formData.customer} onChange={(e) => setFormData({ ...formData, customer: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Message</label>
                  <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] resize-none" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700">Cancel</button>
                <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-900">
                  <Send className="w-4 h-4" />
                  Send Notification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
