import React, { createContext, useContext, useState } from 'react';

const BranchAdminContext = createContext();

export const useBranchAdmin = () => {
  const context = useContext(BranchAdminContext);
  if (!context) {
    throw new Error('useBranchAdmin must be used within BranchAdminProvider');
  }
  return context;
};

export function BranchAdminProvider({ children }) {
  // Branch Data
  const [branchData] = useState({
    id: 'BR-MUM-001',
    name: 'Mumbai Central Branch',
    region: 'Maharashtra',
    code: 'MUM-C-01',
    address: '123, MG Road, Fort, Mumbai - 400001',
    workingHours: {
      start: '09:00',
      end: '19:00'
    },
    serviceCapacity: 25,
    pricingControl: 5 // percentage adjustment
  });

  // Employees
  const [employees, setEmployees] = useState([
    {
      id: 'EMP-001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@autocare.in',
      phone: '+91 98765 43210',
      role: 'Senior Technician',
      status: 'Active',
      attendance: 96,
      branch: 'BR-MUM-001',
      createdBy: 'currentAdmin',
      joinDate: '2023-01-15',
      documents: ['Aadhaar', 'PAN', 'Certificate'],
      skills: ['Engine Repair', 'Diagnostics', 'AC Service'],
      rating: 4.8
    },
    {
      id: 'EMP-002',
      name: 'Priya Sharma',
      email: 'priya.sharma@autocare.in',
      phone: '+91 98765 43211',
      role: 'Service Advisor',
      status: 'Active',
      attendance: 98,
      branch: 'BR-MUM-001',
      createdBy: 'currentAdmin',
      joinDate: '2023-03-20',
      documents: ['Aadhaar', 'PAN'],
      skills: ['Customer Service', 'Sales'],
      rating: 4.9
    },
    {
      id: 'EMP-003',
      name: 'Amit Patel',
      email: 'amit.patel@autocare.in',
      phone: '+91 98765 43212',
      role: 'Technician',
      status: 'Active',
      attendance: 94,
      branch: 'BR-MUM-001',
      createdBy: 'otherAdmin',
      joinDate: '2023-06-10',
      documents: ['Aadhaar'],
      skills: ['Body Work', 'Painting'],
      rating: 4.5
    },
    {
      id: 'EMP-004',
      name: 'Sneha Reddy',
      email: 'sneha.reddy@autocare.in',
      phone: '+91 98765 43213',
      role: 'Parts Manager',
      status: 'Active',
      attendance: 99,
      branch: 'BR-MUM-001',
      createdBy: 'currentAdmin',
      joinDate: '2023-02-01',
      documents: ['Aadhaar', 'PAN', 'Certificate'],
      skills: ['Inventory Management', 'Vendor Relations'],
      rating: 4.7
    },
    {
      id: 'EMP-005',
      name: 'Vikas Singh',
      email: 'vikas.singh@autocare.in',
      phone: '+91 98765 43214',
      role: 'Technician',
      status: 'On Leave',
      attendance: 92,
      branch: 'BR-MUM-001',
      createdBy: 'currentAdmin',
      joinDate: '2023-08-15',
      documents: ['Aadhaar', 'PAN'],
      skills: ['Brakes', 'Suspension'],
      rating: 4.3
    }
  ]);

  // Leave Requests
  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 'LR-001',
      employeeId: 'EMP-001',
      employeeName: 'Rajesh Kumar',
      leaveType: 'Sick Leave',
      startDate: '2024-12-20',
      endDate: '2024-12-21',
      days: 2,
      reason: 'Medical checkup',
      status: 'Pending',
      balance: 8
    },
    {
      id: 'LR-002',
      employeeId: 'EMP-002',
      employeeName: 'Priya Sharma',
      leaveType: 'Casual Leave',
      startDate: '2024-12-25',
      endDate: '2024-12-26',
      days: 2,
      reason: 'Family function',
      status: 'Pending',
      balance: 6
    },
    {
      id: 'LR-003',
      employeeId: 'EMP-005',
      employeeName: 'Vikas Singh',
      leaveType: 'Casual Leave',
      startDate: '2024-12-18',
      endDate: '2024-12-19',
      days: 2,
      reason: 'Personal work',
      status: 'Approved',
      balance: 4
    }
  ]);

  // Performance Evaluations
  const [evaluations, setEvaluations] = useState([
    {
      id: 'EVAL-001',
      employeeId: 'EMP-001',
      employeeName: 'Rajesh Kumar',
      date: '2024-11-15',
      skills: 9,
      punctuality: 8,
      quality: 9,
      teamwork: 8,
      comments: 'Excellent technical skills and customer handling',
      evaluatedBy: 'Branch Admin'
    },
    {
      id: 'EVAL-002',
      employeeId: 'EMP-002',
      employeeName: 'Priya Sharma',
      date: '2024-11-20',
      skills: 9,
      punctuality: 10,
      quality: 9,
      teamwork: 9,
      comments: 'Outstanding service advisor, great with customers',
      evaluatedBy: 'Branch Admin'
    }
  ]);

  // Attendance Data (simplified)
  const [attendance, setAttendance] = useState({
    'EMP-001': {
      '2024-12-01': 'Present',
      '2024-12-02': 'Present',
      '2024-12-03': 'Present',
      '2024-12-04': 'Present',
      '2024-12-05': 'Present',
      '2024-12-06': 'Absent',
      '2024-12-07': 'Present',
      '2024-12-08': 'Present',
      '2024-12-09': 'Present',
      '2024-12-10': 'Present'
    },
    'EMP-002': {
      '2024-12-01': 'Present',
      '2024-12-02': 'Present',
      '2024-12-03': 'Present',
      '2024-12-04': 'Present',
      '2024-12-05': 'Present',
      '2024-12-06': 'Present',
      '2024-12-07': 'Present',
      '2024-12-08': 'Present',
      '2024-12-09': 'Present',
      '2024-12-10': 'Present'
    }
  });

  // Branch KPIs
  const [kpis] = useState({
    totalJobs: 248,
    revenue: 1850000,
    customerSatisfaction: 4.7,
    onTimeDelivery: 94,
    technicianUtilization: 87
  });

  // Actions
  const addEmployee = (employeeData) => {
    const newEmployee = {
      ...employeeData,
      id: `EMP-${String(employees.length + 1).padStart(3, '0')}`,
      createdBy: 'currentAdmin',
      joinDate: new Date().toISOString().split('T')[0]
    };
    setEmployees([...employees, newEmployee]);
    return newEmployee;
  };

  const updateEmployee = (id, updates) => {
    setEmployees(employees.map(emp => 
      emp.id === id ? { ...emp, ...updates } : emp
    ));
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const approveLeave = (id) => {
    setLeaveRequests(leaveRequests.map(req =>
      req.id === id ? { ...req, status: 'Approved' } : req
    ));
  };

  const rejectLeave = (id, reason) => {
    setLeaveRequests(leaveRequests.map(req =>
      req.id === id ? { ...req, status: 'Rejected', rejectionReason: reason } : req
    ));
  };

  const addEvaluation = (evaluationData) => {
    const newEvaluation = {
      ...evaluationData,
      id: `EVAL-${String(evaluations.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
      evaluatedBy: 'Branch Admin'
    };
    setEvaluations([...evaluations, newEvaluation]);
    return newEvaluation;
  };

  const updateBranchSettings = (updates) => {
    // This would validate pricing changes and show warnings
    if (updates.pricingControl && Math.abs(updates.pricingControl) > 10) {
      return {
        success: false,
        requiresApproval: true,
        message: 'Price changes >10% require Super Admin approval'
      };
    }
    return {
      success: true,
      message: 'Branch settings updated successfully'
    };
  };

  const value = {
    // Data
    branchData,
    employees,
    leaveRequests,
    evaluations,
    attendance,
    kpis,
    
    // Actions
    addEmployee,
    updateEmployee,
    deleteEmployee,
    approveLeave,
    rejectLeave,
    addEvaluation,
    updateBranchSettings
  };

  return (
    <BranchAdminContext.Provider value={value}>
      {children}
    </BranchAdminContext.Provider>
  );
}
