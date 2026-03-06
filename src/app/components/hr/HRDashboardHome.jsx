import React from 'react';
import { useHR } from '../../contexts/HRContext';
import { 
  Users, 
  ClipboardCheck, 
  Calendar, 
  AlertCircle,
  DollarSign,
  TrendingUp,
  UserPlus,
  FileCheck,
  GraduationCap,
  LogOut as ExitIcon,
  ArrowRight,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';

export default function HRDashboardHome({ onNavigate }) {
  const { employees, attendanceRecords, leaveRequests, grievances, payrollRecords, appraisals } = useHR();

  // Calculate stats
  const totalEmployees = employees.filter(emp => emp.status !== 'Separated').length;
  const activeEmployees = employees.filter(emp => emp.status === 'Active').length;
  const onProbation = employees.filter(emp => emp.status === 'On Probation').length;
  const noticePeriod = employees.filter(emp => emp.status === 'Notice Period').length;

  // Today's attendance
  const today = new Date().toISOString().split('T')[0];
  const todayAttendance = attendanceRecords.filter(rec => rec.date === today);
  const presentToday = todayAttendance.filter(rec => rec.status === 'Present' || rec.status === 'Half-day').length;
  const attendancePercent = totalEmployees > 0 ? ((presentToday / totalEmployees) * 100).toFixed(1) : 0;

  // Leave requests
  const pendingLeaves = leaveRequests.filter(req => req.status === 'Pending').length;
  const approvedLeaves = leaveRequests.filter(req => req.status === 'Approved').length;

  // Grievances
  const pendingGrievances = grievances.filter(grv => grv.status === 'Pending' || grv.status === 'Under Investigation').length;
  const highSeverityGrievances = grievances.filter(grv => grv.severity === 'High' && grv.status !== 'Resolved').length;

  // Payroll
  const currentMonthPayroll = payrollRecords.find(rec => rec.status === 'Pending');
  
  // Performance
  const pendingAppraisals = appraisals.filter(app => app.status === 'Pending').length;
  const completedAppraisals = appraisals.filter(app => app.status === 'Completed').length;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">HR Dashboard</h1>
        <p className="text-gray-600 text-sm">Welcome back! Here's your HR overview for today</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('employees')}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{totalEmployees}</div>
          <div className="text-sm text-gray-600 mb-2">Total Employees</div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-green-600 font-semibold">{activeEmployees} Active</span>
            <span className="text-gray-400">•</span>
            <span className="text-yellow-600 font-semibold">{onProbation} Probation</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('attendance')}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ClipboardCheck className="w-6 h-6 text-green-600" />
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{attendancePercent}%</div>
          <div className="text-sm text-gray-600 mb-2">Today's Attendance</div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-green-600 font-semibold">{presentToday} Present</span>
            <span className="text-gray-400">•</span>
            <span className="text-red-600 font-semibold">{totalEmployees - presentToday} Absent</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('leave')}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{pendingLeaves}</div>
          <div className="text-sm text-gray-600 mb-2">Pending Leave Approvals</div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-purple-600 font-semibold">{approvedLeaves} Approved</span>
            <span className="text-gray-400">•</span>
            <span className="text-orange-600 font-semibold">Action Needed</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('grievance')}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{pendingGrievances}</div>
          <div className="text-sm text-gray-600 mb-2">Pending Grievances</div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-red-600 font-semibold">{highSeverityGrievances} High Severity</span>
            <span className="text-gray-400">•</span>
            <span className="text-orange-600 font-semibold">Urgent</span>
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600">Payroll Status</span>
            <DollarSign className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-black mb-1">
            {currentMonthPayroll ? '₹' + (currentMonthPayroll.totalAmount / 100000).toFixed(1) + 'L' : 'N/A'}
          </div>
          <div className="text-xs text-gray-600 mb-3">
            {currentMonthPayroll ? currentMonthPayroll.month : 'No pending payroll'}
          </div>
          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
            currentMonthPayroll?.status === 'Pending' ? 'bg-orange-50 text-orange-700' : 'bg-green-50 text-green-700'
          }`}>
            <Clock className="w-3 h-3" />
            {currentMonthPayroll?.status || 'Completed'}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600">Performance Reviews</span>
            <TrendingUp className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-black mb-1">{pendingAppraisals}</div>
          <div className="text-xs text-gray-600 mb-3">Pending reviews</div>
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle className="w-3 h-3 text-green-600" />
            <span className="text-green-600 font-semibold">{completedAppraisals} Completed</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600">Notice Period</span>
            <ExitIcon className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-2xl font-bold text-black mb-1">{noticePeriod}</div>
          <div className="text-xs text-gray-600 mb-3">Employees leaving</div>
          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
            noticePeriod > 0 ? 'bg-yellow-50 text-yellow-700' : 'bg-gray-50 text-gray-700'
          }`}>
            {noticePeriod > 0 ? 'Exit Processing Required' : 'No Exits'}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Quick Actions Panel */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onNavigate('payroll')}
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-[#C5FF4D] hover:bg-gray-50 transition-all"
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-black">Process Payroll</div>
                <div className="text-xs text-gray-500">Monthly salary</div>
              </div>
            </button>

            <button 
              onClick={() => onNavigate('leave')}
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-[#C5FF4D] hover:bg-gray-50 transition-all"
            >
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-black">Approve Leave</div>
                <div className="text-xs text-gray-500">{pendingLeaves} pending</div>
              </div>
            </button>

            <button 
              onClick={() => onNavigate('training')}
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-[#C5FF4D] hover:bg-gray-50 transition-all"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-black">Create Training</div>
                <div className="text-xs text-gray-500">Schedule program</div>
              </div>
            </button>

            <button 
              onClick={() => onNavigate('employees')}
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-[#C5FF4D] hover:bg-gray-50 transition-all"
            >
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <UserPlus className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-black">Add Employee</div>
                <div className="text-xs text-gray-500">New hire</div>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Pending Leave Requests */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-black">Pending Leave Requests</h2>
            <button 
              onClick={() => onNavigate('leave')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {leaveRequests.filter(req => req.status === 'Pending').slice(0, 3).map(leave => (
              <div key={leave.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-black">{leave.empName}</div>
                  <div className="text-xs text-gray-600">{leave.leaveType} • {leave.days} day(s)</div>
                  <div className="text-xs text-gray-500">{leave.fromDate} to {leave.toDate}</div>
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 bg-green-100 text-green-600 rounded hover:bg-green-200 transition-colors">
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors">
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {pendingLeaves === 0 && (
              <div className="text-center py-6 text-gray-500 text-sm">
                No pending leave requests
              </div>
            )}
          </div>
        </div>
      </div>

      {/* High Priority Grievances */}
      {highSeverityGrievances > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-black mb-1">High Priority Grievances Require Attention</h3>
              <p className="text-sm text-gray-700 mb-3">
                {highSeverityGrievances} high severity grievance(s) need immediate action to meet SLA requirements.
              </p>
              <button 
                onClick={() => onNavigate('grievance')}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Review Grievances
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
