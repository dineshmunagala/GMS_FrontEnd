import React, { useState } from 'react';
import { useHR } from '../../contexts/HRContext';
import { toast } from 'sonner';
import { ClipboardCheck, Calendar, Download, Edit, TrendingUp, Users, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export default function AttendanceManagement() {
  const { employees, attendanceRecords, markAttendance, updateAttendance } = useHR();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [correctionData, setCorrectionData] = useState({ id: null, status: '', checkIn: '', checkOut: '' });

  const todayRecords = attendanceRecords.filter(rec => rec.date === selectedDate);
  const presentCount = todayRecords.filter(rec => rec.status === 'Present' || rec.status === 'Half-day').length;
  const absentCount = todayRecords.filter(rec => rec.status === 'Absent').length;
  const lateCount = todayRecords.filter(rec => rec.checkIn > '09:00' && rec.status !== 'Absent').length;
  const attendancePercent = ((presentCount / employees.length) * 100).toFixed(1);

  const handleCorrection = (record) => {
    setCorrectionData({
      id: record.id,
      status: record.status,
      checkIn: record.checkIn,
      checkOut: record.checkOut
    });
    setShowCorrectionModal(true);
  };

  const submitCorrection = () => {
    if (!correctionData.id) return;
    updateAttendance(correctionData.id, {
      status: correctionData.status,
      checkIn: correctionData.checkIn,
      checkOut: correctionData.checkOut,
      corrected: true
    });
    toast.success('Attendance corrected successfully (Pending Admin approval)');
    setShowCorrectionModal(false);
  };

  const handleExport = () => {
    toast.success('Exporting attendance report...');
    setTimeout(() => toast.success('Attendance report exported to PDF'), 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Present': return 'bg-green-50 text-green-700';
      case 'Absent': return 'bg-red-50 text-red-700';
      case 'Half-day': return 'bg-yellow-50 text-yellow-700';
      case 'On Leave': return 'bg-blue-50 text-blue-700';
      case 'Work From Home': return 'bg-purple-50 text-purple-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Attendance Management</h1>
          <p className="text-gray-600 text-sm">Track and manage employee attendance</p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Attendance %</span>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">{attendancePercent}%</div>
          <div className="text-xs text-green-600 mt-1">Today</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Present</span>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">{presentCount}</div>
          <div className="text-xs text-gray-600 mt-1">Employees</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Absent</span>
            <XCircle className="w-5 h-5 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-black">{absentCount}</div>
          <div className="text-xs text-gray-600 mt-1">Employees</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Late Arrivals</span>
            <Clock className="w-5 h-5 text-orange-500" />
          </div>
          <div className="text-3xl font-bold text-black">{lateCount}</div>
          <div className="text-xs text-gray-600 mt-1">Today</div>
        </div>
      </div>

      {/* Date Selector */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center gap-4">
          <Calendar className="w-5 h-5 text-gray-600" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
          />
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Employee</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Check In</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Check Out</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Overtime</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {todayRecords.map((record) => {
                const emp = employees.find(e => e.id === record.empId);
                return (
                  <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div>
                        <div className="text-sm font-semibold text-black">{emp?.name}</div>
                        <div className="text-xs text-gray-600">{record.empId}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-gray-700">{record.checkIn}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-gray-700">{record.checkOut}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(record.status)}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-gray-700">{record.overtime}</span>
                    </td>
                    <td className="py-4 px-6">
                      <button onClick={() => handleCorrection(record)} className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Correct Attendance">
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Correction Modal */}
      {showCorrectionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-black">Attendance Correction</h2>
              <p className="text-sm text-gray-600 mt-1">Requires Admin approval</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">STATUS</label>
                <select
                  value={correctionData.status}
                  onChange={(e) => setCorrectionData({...correctionData, status: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Half-day">Half-day</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Work From Home">Work From Home</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">CHECK IN</label>
                  <input
                    type="time"
                    value={correctionData.checkIn}
                    onChange={(e) => setCorrectionData({...correctionData, checkIn: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">CHECK OUT</label>
                  <input
                    type="time"
                    value={correctionData.checkOut}
                    onChange={(e) => setCorrectionData({...correctionData, checkOut: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button onClick={() => setShowCorrectionModal(false)} className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                Cancel
              </button>
              <button onClick={submitCorrection} className="px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors">
                Submit Correction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
