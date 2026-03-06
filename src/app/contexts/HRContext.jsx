import React, { createContext, useContext, useState } from 'react';

const HRContext = createContext();

export const useHR = () => {
  const context = useContext(HRContext);
  if (!context) {
    throw new Error('useHR must be used within HRProvider');
  }
  return context;
};

export const HRProvider = ({ children }) => {
  // Employee Master Data
  const [employees, setEmployees] = useState([
    {
      id: 'EMP/MUM/2024/0001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@garageos.com',
      phone: '+91 98765 43210',
      designation: 'Senior Mechanic',
      department: 'Service',
      branch: 'Mumbai Main',
      joiningDate: '2022-01-15',
      status: 'Active',
      reportingTo: 'Amit Sharma',
      salary: 45000,
      leaveBalance: { cl: 8, sl: 5, el: 12 },
      performanceRating: 4.5,
      documents: ['Aadhaar', 'PAN', 'Qualification']
    },
    {
      id: 'EMP/MUM/2024/0002',
      name: 'Priya Singh',
      email: 'priya.singh@garageos.com',
      phone: '+91 98765 43211',
      designation: 'Service Advisor',
      department: 'Customer Service',
      branch: 'Mumbai Main',
      joiningDate: '2023-03-20',
      status: 'Active',
      reportingTo: 'Sunita Patel',
      salary: 35000,
      leaveBalance: { cl: 10, sl: 6, el: 15 },
      performanceRating: 4.2,
      documents: ['Aadhaar', 'PAN']
    },
    {
      id: 'EMP/DEL/2024/0001',
      name: 'Amit Verma',
      email: 'amit.verma@garageos.com',
      phone: '+91 98765 43212',
      designation: 'Parts Manager',
      department: 'Inventory',
      branch: 'Delhi Branch',
      joiningDate: '2021-11-10',
      status: 'Active',
      reportingTo: 'Rahul Khanna',
      salary: 50000,
      leaveBalance: { cl: 5, sl: 3, el: 20 },
      performanceRating: 4.7,
      documents: ['Aadhaar', 'PAN', 'Qualification', 'Experience']
    },
    {
      id: 'EMP/MUM/2024/0003',
      name: 'Neha Desai',
      email: 'neha.desai@garageos.com',
      phone: '+91 98765 43213',
      designation: 'Receptionist',
      department: 'Administration',
      branch: 'Mumbai Main',
      joiningDate: '2024-01-05',
      status: 'On Probation',
      reportingTo: 'Sunita Patel',
      salary: 25000,
      leaveBalance: { cl: 12, sl: 6, el: 0 },
      performanceRating: 3.8,
      documents: ['Aadhaar', 'PAN']
    },
    {
      id: 'EMP/BLR/2023/0015',
      name: 'Vikram Malhotra',
      email: 'vikram.malhotra@garageos.com',
      phone: '+91 98765 43214',
      designation: 'Technician',
      department: 'Service',
      branch: 'Bangalore Branch',
      joiningDate: '2023-06-12',
      status: 'Notice Period',
      reportingTo: 'Amit Sharma',
      salary: 32000,
      leaveBalance: { cl: 2, sl: 1, el: 8 },
      performanceRating: 3.5,
      documents: ['Aadhaar', 'PAN', 'Qualification']
    }
  ]);

  // Attendance Records
  const [attendanceRecords, setAttendanceRecords] = useState([
    { id: 1, empId: 'EMP/MUM/2024/0001', date: '2024-12-19', status: 'Present', checkIn: '09:05', checkOut: '18:15', overtime: '0:15' },
    { id: 2, empId: 'EMP/MUM/2024/0002', date: '2024-12-19', status: 'Present', checkIn: '09:00', checkOut: '18:00', overtime: '0:00' },
    { id: 3, empId: 'EMP/DEL/2024/0001', date: '2024-12-19', status: 'Present', checkIn: '08:55', checkOut: '18:30', overtime: '0:30' },
    { id: 4, empId: 'EMP/MUM/2024/0003', date: '2024-12-19', status: 'Half-day', checkIn: '09:00', checkOut: '13:00', overtime: '0:00' },
    { id: 5, empId: 'EMP/BLR/2023/0015', date: '2024-12-19', status: 'Absent', checkIn: '-', checkOut: '-', overtime: '0:00' }
  ]);

  // Leave Requests
  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 1,
      empId: 'EMP/MUM/2024/0001',
      empName: 'Rajesh Kumar',
      leaveType: 'Casual Leave',
      fromDate: '2024-12-23',
      toDate: '2024-12-24',
      days: 2,
      reason: 'Personal work',
      status: 'Pending',
      appliedOn: '2024-12-18',
      approver: 'Amit Sharma'
    },
    {
      id: 2,
      empId: 'EMP/MUM/2024/0002',
      empName: 'Priya Singh',
      leaveType: 'Sick Leave',
      fromDate: '2024-12-20',
      toDate: '2024-12-20',
      days: 1,
      reason: 'Fever',
      status: 'Approved',
      appliedOn: '2024-12-19',
      approver: 'Sunita Patel',
      approvedOn: '2024-12-19'
    },
    {
      id: 3,
      empId: 'EMP/DEL/2024/0001',
      empName: 'Amit Verma',
      leaveType: 'Earned Leave',
      fromDate: '2024-12-25',
      toDate: '2024-12-28',
      days: 4,
      reason: 'Family vacation',
      status: 'Pending',
      appliedOn: '2024-12-17',
      approver: 'Rahul Khanna'
    }
  ]);

  // Performance Appraisals
  const [appraisals, setAppraisals] = useState([
    {
      id: 1,
      empId: 'EMP/MUM/2024/0001',
      empName: 'Rajesh Kumar',
      cycle: 'Q4 2024',
      reviewDate: '2024-12-15',
      status: 'Completed',
      ratings: {
        'Technical Skills': 5,
        'Teamwork': 4,
        'Communication': 4,
        'Punctuality': 5,
        'Customer Service': 5
      },
      overallScore: 4.6,
      reviewer: 'Amit Sharma',
      comments: 'Excellent performance. Recommended for promotion.'
    },
    {
      id: 2,
      empId: 'EMP/MUM/2024/0002',
      empName: 'Priya Singh',
      cycle: 'Q4 2024',
      reviewDate: '2024-12-16',
      status: 'Completed',
      ratings: {
        'Technical Skills': 4,
        'Teamwork': 4,
        'Communication': 5,
        'Punctuality': 4,
        'Customer Service': 5
      },
      overallScore: 4.4,
      reviewer: 'Sunita Patel',
      comments: 'Very good customer handling skills.'
    },
    {
      id: 3,
      empId: 'EMP/MUM/2024/0003',
      empName: 'Neha Desai',
      cycle: 'Q4 2024',
      reviewDate: null,
      status: 'Pending',
      ratings: null,
      overallScore: null,
      reviewer: 'Sunita Patel',
      comments: null
    }
  ]);

  // Training Programs
  const [trainings, setTrainings] = useState([
    {
      id: 1,
      title: 'Advanced Diagnostics Training',
      type: 'Technical',
      startDate: '2024-12-20',
      endDate: '2024-12-22',
      duration: '3 days',
      trainer: 'External - AutoTech Institute',
      participants: ['EMP/MUM/2024/0001', 'EMP/BLR/2023/0015'],
      cost: 25000,
      status: 'Scheduled',
      location: 'Mumbai Main Branch'
    },
    {
      id: 2,
      title: 'Customer Service Excellence',
      type: 'Soft Skills',
      startDate: '2024-12-18',
      endDate: '2024-12-19',
      duration: '2 days',
      trainer: 'Internal - Sunita Patel',
      participants: ['EMP/MUM/2024/0002', 'EMP/MUM/2024/0003'],
      cost: 5000,
      status: 'Ongoing',
      location: 'Mumbai Main Branch'
    },
    {
      id: 3,
      title: 'Inventory Management Software',
      type: 'Technical',
      startDate: '2024-12-15',
      endDate: '2024-12-15',
      duration: '1 day',
      trainer: 'Internal - Amit Verma',
      participants: ['EMP/DEL/2024/0001'],
      cost: 2000,
      status: 'Completed',
      location: 'Delhi Branch'
    }
  ]);

  // Grievances
  const [grievances, setGrievances] = useState([
    {
      id: 'GRV/2024/001',
      empId: 'EMP/MUM/2024/0001',
      empName: 'Rajesh Kumar',
      category: 'Workplace Harassment',
      severity: 'High',
      description: 'Inappropriate behavior by colleague',
      filedOn: '2024-12-10',
      status: 'Under Investigation',
      assignedTo: 'HR Manager',
      sla: '7 days',
      daysElapsed: 9,
      resolution: null
    },
    {
      id: 'GRV/2024/002',
      empId: 'EMP/MUM/2024/0002',
      empName: 'Priya Singh',
      category: 'Salary Related',
      severity: 'Medium',
      description: 'Incentive calculation incorrect for Nov 2024',
      filedOn: '2024-12-05',
      status: 'Resolved',
      assignedTo: 'Payroll Team',
      sla: '5 days',
      daysElapsed: 3,
      resolution: 'Incentive recalculated and paid on Dec 10.'
    },
    {
      id: 'GRV/2024/003',
      empId: 'EMP/MUM/2024/0003',
      empName: 'Neha Desai',
      category: 'Work Environment',
      severity: 'Low',
      description: 'AC not working in reception area',
      filedOn: '2024-12-18',
      status: 'Pending',
      assignedTo: 'Admin Team',
      sla: '3 days',
      daysElapsed: 1,
      resolution: null
    }
  ]);

  // Payroll Records
  const [payrollRecords, setPayrollRecords] = useState([
    {
      id: 1,
      month: 'December 2024',
      totalEmployees: 124,
      processedOn: null,
      status: 'Pending',
      totalAmount: 5480000,
      approvedBy: null
    },
    {
      id: 2,
      month: 'November 2024',
      totalEmployees: 120,
      processedOn: '2024-12-05',
      status: 'Completed',
      totalAmount: 5280000,
      approvedBy: 'Admin'
    }
  ]);

  // CRUD Operations for Employees
  const addEmployee = (employee) => {
    const newEmp = {
      ...employee,
      id: `EMP/${employee.branch?.substring(0, 3).toUpperCase()}/2024/${String(employees.length + 1).padStart(4, '0')}`,
      status: employee.status || 'Active',
      leaveBalance: { cl: 12, sl: 6, el: 15 }
    };
    setEmployees([...employees, newEmp]);
  };

  const updateEmployee = (id, updates) => {
    setEmployees(employees.map(emp => emp.id === id ? { ...emp, ...updates } : emp));
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.map(emp => emp.id === id ? { ...emp, status: 'Separated' } : emp));
  };

  // Attendance Operations
  const markAttendance = (record) => {
    setAttendanceRecords([...attendanceRecords, { ...record, id: attendanceRecords.length + 1 }]);
  };

  const updateAttendance = (id, updates) => {
    setAttendanceRecords(attendanceRecords.map(rec => rec.id === id ? { ...rec, ...updates } : rec));
  };

  // Leave Operations
  const addLeaveRequest = (request) => {
    setLeaveRequests([...leaveRequests, { ...request, id: leaveRequests.length + 1 }]);
  };

  const approveLeave = (id, approverName) => {
    setLeaveRequests(leaveRequests.map(req => 
      req.id === id ? { ...req, status: 'Approved', approvedOn: new Date().toISOString().split('T')[0], approvedBy: approverName } : req
    ));
    
    // Deduct leave balance
    const leave = leaveRequests.find(req => req.id === id);
    if (leave) {
      const emp = employees.find(e => e.id === leave.empId);
      if (emp) {
        const leaveType = leave.leaveType.includes('Casual') ? 'cl' : leave.leaveType.includes('Sick') ? 'sl' : 'el';
        updateEmployee(emp.id, {
          leaveBalance: {
            ...emp.leaveBalance,
            [leaveType]: emp.leaveBalance[leaveType] - leave.days
          }
        });
      }
    }
  };

  const rejectLeave = (id, reason) => {
    setLeaveRequests(leaveRequests.map(req => 
      req.id === id ? { ...req, status: 'Rejected', rejectionReason: reason } : req
    ));
  };

  // Performance Operations
  const addAppraisal = (appraisal) => {
    setAppraisals([...appraisals, { ...appraisal, id: appraisals.length + 1 }]);
  };

  const updateAppraisal = (id, updates) => {
    setAppraisals(appraisals.map(app => app.id === id ? { ...app, ...updates } : app));
  };

  // Training Operations
  const addTraining = (training) => {
    setTrainings([...trainings, { ...training, id: trainings.length + 1 }]);
  };

  const updateTraining = (id, updates) => {
    setTrainings(trainings.map(trn => trn.id === id ? { ...trn, ...updates } : trn));
  };

  // Grievance Operations
  const addGrievance = (grievance) => {
    const newGrv = {
      ...grievance,
      id: `GRV/2024/${String(grievances.length + 1).padStart(3, '0')}`,
      filedOn: new Date().toISOString().split('T')[0],
      status: 'Pending',
      daysElapsed: 0
    };
    setGrievances([...grievances, newGrv]);
  };

  const updateGrievance = (id, updates) => {
    setGrievances(grievances.map(grv => grv.id === id ? { ...grv, ...updates } : grv));
  };

  // Payroll Operations
  const processPayroll = (monthData) => {
    setPayrollRecords(payrollRecords.map(rec => 
      rec.month === monthData.month ? { ...rec, ...monthData } : rec
    ));
  };

  const value = {
    employees,
    attendanceRecords,
    leaveRequests,
    appraisals,
    trainings,
    grievances,
    payrollRecords,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    markAttendance,
    updateAttendance,
    addLeaveRequest,
    approveLeave,
    rejectLeave,
    addAppraisal,
    updateAppraisal,
    addTraining,
    updateTraining,
    addGrievance,
    updateGrievance,
    processPayroll
  };

  return <HRContext.Provider value={value}>{children}</HRContext.Provider>;
};
