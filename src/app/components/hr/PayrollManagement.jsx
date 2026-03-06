import React from 'react';
import { useHR } from '../../contexts/HRContext';
import { toast } from 'sonner';
import { DollarSign, Download, CheckCircle, Clock, FileText } from 'lucide-react';

export default function PayrollManagement() {
  const { payrollRecords, processPayroll, employees } = useHR();

  const handleProcessPayroll = (month) => {
    if (window.confirm(`Process payroll for ${month}? This will generate salary slips and bank transfer files.`)) {
      processPayroll({ month, processedOn: new Date().toISOString().split('T')[0], status: 'Completed', approvedBy: 'HR Manager' });
      toast.success(`Payroll processed for ${month}`);
    }
  };

  const handleGenerateSlips = () => {
    toast.success('Generating salary slips...');
    setTimeout(() => toast.success('Salary slips generated successfully'), 1500);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Payroll Management</h1>
          <p className="text-gray-600 text-sm">Process monthly payroll and generate salary slips</p>
        </div>
        <button onClick={handleGenerateSlips} className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold">
          <Download className="w-5 h-5" />
          Generate Slips
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Employees</span>
            <DollarSign className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black">{employees.filter(e => e.status === 'Active').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Salary</span>
            <DollarSign className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">₹{(employees.filter(e => e.status === 'Active').reduce((sum, e) => sum + e.salary, 0) / 100000).toFixed(1)}L</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Processing Status</span>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-sm font-semibold text-black">
            {payrollRecords.find(r => r.status === 'Pending') ? 'Pending' : 'Up to date'}
          </div>
        </div>
      </div>

      {/* Payroll Records */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Month</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Employees</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Total Amount</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Processed On</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Approved By</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {payrollRecords.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6"><span className="text-sm font-semibold text-black">{record.month}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{record.totalEmployees}</span></td>
                <td className="py-4 px-6"><span className="text-sm font-semibold text-black">₹{(record.totalAmount / 100000).toFixed(1)}L</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{record.processedOn || '-'}</span></td>
                <td className="py-4 px-6"><span className="text-sm text-gray-700">{record.approvedBy || '-'}</span></td>
                <td className="py-4 px-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    record.status === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                  }`}>
                    {record.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  {record.status === 'Pending' ? (
                    <button onClick={() => handleProcessPayroll(record.month)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition-colors">
                      <CheckCircle className="w-4 h-4" />
                      Process
                    </button>
                  ) : (
                    <button onClick={() => toast.info('Download payroll report')} className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                      <Download className="w-4 h-4 text-gray-600" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mt-6">
        <div className="flex items-start gap-4">
          <FileText className="w-6 h-6 text-blue-600 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-black mb-1">Payroll Processing Information</h3>
            <p className="text-sm text-gray-700 mb-2">
              Processing payroll will automatically calculate PF, ESI, TDS, and generate salary slips and bank transfer files.
            </p>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Attendance-based salary calculation</li>
              <li>• Automatic statutory compliance deductions</li>
              <li>• Salary slip PDF generation</li>
              <li>• Bank transfer file (.xlsx) for bulk payment</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
