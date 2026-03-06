import React, { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { Plus, DollarSign, TrendingUp, FileText, IndianRupee } from 'lucide-react';

export default function FinanceBilling() {
  const { invoices, financialStats, addInvoice, markInvoicePaid } = useAdmin();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customer: '', amount: 0, date: '', status: 'Pending', branch: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addInvoice(formData);
    setFormData({ customer: '', amount: 0, date: '', status: 'Pending', branch: '' });
    setShowForm(false);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-black mb-2">Finance & Billing</h1>
          <p className="text-gray-600 text-sm">Invoices/payments, tax compliance, and revenue tracking</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 font-semibold shadow-lg">
          <Plus className="w-5 h-5" />
          Create Invoice
        </button>
      </div>

      <div className="grid grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <IndianRupee className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-black mb-1">₹{(financialStats.totalRevenue / 100000).toFixed(1)}L</div>
          <div className="text-sm text-gray-600">Total Revenue</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-black mb-1">₹{(financialStats.monthlyRevenue / 100000).toFixed(1)}L</div>
          <div className="text-sm text-gray-600">Monthly Revenue</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4">
            <DollarSign className="w-6 h-6 text-red-500" />
          </div>
          <div className="text-2xl font-bold text-black mb-1">₹{(financialStats.pendingPayments / 1000).toFixed(0)}K</div>
          <div className="text-sm text-gray-600">Pending Payments</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <FileText className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-black mb-1">₹{(financialStats.taxCollected / 1000).toFixed(0)}K</div>
          <div className="text-sm text-gray-600">Tax Collected</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-black mb-1">₹{(financialStats.profit / 100000).toFixed(1)}L</div>
          <div className="text-sm text-gray-600">Profit</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Invoice ID</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Branch</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {invoices.map(invoice => (
              <tr key={invoice.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-black">{invoice.id}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{invoice.customer}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{invoice.branch}</td>
                <td className="px-6 py-4 text-sm font-semibold text-black">₹{invoice.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{invoice.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${invoice.status === 'Paid' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                    {invoice.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {invoice.status === 'Pending' && (
                    <button onClick={() => markInvoicePaid(invoice.id)} className="text-sm text-green-600 hover:text-green-700 font-semibold">
                      Mark Paid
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
              <h2 className="font-bold text-black">Create Invoice</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Customer</label>
                  <input type="text" value={formData.customer} onChange={(e) => setFormData({ ...formData, customer: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Amount (₹)</label>
                  <input type="number" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: parseInt(e.target.value) })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Branch</label>
                  <input type="text" value={formData.branch} onChange={(e) => setFormData({ ...formData, branch: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Date</label>
                  <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]" />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-900">Create Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
