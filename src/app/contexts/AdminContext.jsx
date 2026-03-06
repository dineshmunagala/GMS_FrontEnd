import React, { createContext, useContext, useState } from 'react';
import { toast } from 'sonner';

const AdminContext = createContext();

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}

export function AdminProvider({ children }) {
  // Branch Management
  const [branches, setBranches] = useState([
    { id: 1, name: 'Mumbai Central', supervisor: 'Rajesh Kumar', location: 'Mumbai, Maharashtra', employees: 24, revenue: 450000, status: 'Active', performance: 92 },
    { id: 2, name: 'Delhi NCR', supervisor: 'Amit Sharma', location: 'Delhi, NCR', employees: 18, revenue: 380000, status: 'Active', performance: 88 },
    { id: 3, name: 'Bangalore Tech', supervisor: 'Priya Singh', location: 'Bangalore, Karnataka', employees: 31, revenue: 520000, status: 'Active', performance: 95 },
    { id: 4, name: 'Chennai Marina', supervisor: 'Suresh Reddy', location: 'Chennai, Tamil Nadu', employees: 15, revenue: 290000, status: 'Active', performance: 85 },
  ]);

  // Employee Management
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Arjun Patel', role: 'Senior Technician', branch: 'Mumbai Central', email: 'arjun@manthatech.com', phone: '+91 98765 43210', productivity: 94, status: 'Active' },
    { id: 2, name: 'Sneha Rao', role: 'Service Advisor', branch: 'Mumbai Central', email: 'sneha@manthatech.com', phone: '+91 98765 43211', productivity: 89, status: 'Active' },
    { id: 3, name: 'Vikram Singh', role: 'Technician', branch: 'Delhi NCR', email: 'vikram@manthatech.com', phone: '+91 98765 43212', productivity: 91, status: 'Active' },
    { id: 4, name: 'Anjali Gupta', role: 'Manager', branch: 'Bangalore Tech', email: 'anjali@manthatech.com', phone: '+91 98765 43213', productivity: 96, status: 'Active' },
  ]);

  // Customer & Appointments
  const [customers, setCustomers] = useState([
    { id: 1, name: 'Rohit Sharma', vehicle: 'Honda City', phone: '+91 98765 11111', email: 'rohit@example.com', appointments: 12, lastVisit: '2024-12-15', status: 'Active' },
    { id: 2, name: 'Priya Nair', vehicle: 'Toyota Fortuner', phone: '+91 98765 22222', email: 'priya@example.com', appointments: 8, lastVisit: '2024-12-10', status: 'Active' },
    { id: 3, name: 'Karan Mehta', vehicle: 'Maruti Swift', phone: '+91 98765 33333', email: 'karan@example.com', appointments: 15, lastVisit: '2024-12-18', status: 'Active' },
  ]);

  const [appointments, setAppointments] = useState([
    { id: 1, customerId: 1, customerName: 'Rohit Sharma', branch: 'Mumbai Central', service: 'General Service', date: '2024-12-20', time: '10:00 AM', status: 'Scheduled' },
    { id: 2, customerId: 2, customerName: 'Priya Nair', branch: 'Bangalore Tech', service: 'Oil Change', date: '2024-12-21', time: '02:00 PM', status: 'Scheduled' },
    { id: 3, customerId: 3, customerName: 'Karan Mehta', branch: 'Delhi NCR', service: 'Brake Repair', date: '2024-12-19', time: '11:00 AM', status: 'Completed' },
  ]);

  // Service & Job Cards
  const [services, setServices] = useState([
    { id: 1, name: 'General Service', category: 'Maintenance', price: 2500, duration: '2 hours', quality: 95 },
    { id: 2, name: 'Oil Change', category: 'Maintenance', price: 1500, duration: '1 hour', quality: 98 },
    { id: 3, name: 'Brake Repair', category: 'Repair', price: 4500, duration: '3 hours', quality: 92 },
    { id: 4, name: 'AC Service', category: 'Maintenance', price: 3500, duration: '2.5 hours', quality: 94 },
  ]);

  const [jobCards, setJobCards] = useState([
    { id: 'JC001', customer: 'Rohit Sharma', service: 'General Service', branch: 'Mumbai Central', technician: 'Arjun Patel', status: 'In Progress', progress: 65 },
    { id: 'JC002', customer: 'Priya Nair', service: 'Oil Change', branch: 'Bangalore Tech', technician: 'Anjali Gupta', status: 'Pending', progress: 0 },
    { id: 'JC003', customer: 'Karan Mehta', service: 'Brake Repair', branch: 'Delhi NCR', technician: 'Vikram Singh', status: 'Completed', progress: 100 },
  ]);

  // Inventory & Parts
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Engine Oil', category: 'Lubricants', stock: 150, minStock: 50, branch: 'Central Warehouse', price: 450, status: 'In Stock' },
    { id: 2, name: 'Brake Pads', category: 'Parts', stock: 85, minStock: 30, branch: 'Central Warehouse', price: 1200, status: 'In Stock' },
    { id: 3, name: 'Air Filter', category: 'Filters', stock: 25, minStock: 40, branch: 'Mumbai Central', price: 350, status: 'Low Stock' },
    { id: 4, name: 'Spark Plugs', category: 'Parts', stock: 120, minStock: 50, branch: 'Central Warehouse', price: 280, status: 'In Stock' },
  ]);

  // Finance & Billing
  const [invoices, setInvoices] = useState([
    { id: 'INV-001', customer: 'Rohit Sharma', amount: 2500, date: '2024-12-15', status: 'Paid', branch: 'Mumbai Central' },
    { id: 'INV-002', customer: 'Priya Nair', amount: 1500, date: '2024-12-10', status: 'Paid', branch: 'Bangalore Tech' },
    { id: 'INV-003', customer: 'Karan Mehta', amount: 4500, date: '2024-12-18', status: 'Pending', branch: 'Delhi NCR' },
  ]);

  const [financialStats, setFinancialStats] = useState({
    totalRevenue: 1640000,
    monthlyRevenue: 380000,
    pendingPayments: 45000,
    taxCollected: 68400,
    profit: 256000
  });

  // Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'Service Reminder', customer: 'Rohit Sharma', message: 'Service due in 3 days', date: '2024-12-18', status: 'Unread' },
    { id: 2, type: 'Follow-up', customer: 'Priya Nair', message: 'Follow-up after service', date: '2024-12-17', status: 'Sent' },
    { id: 3, type: 'Update', message: 'New inventory arrived', date: '2024-12-16', status: 'Read' },
  ]);

  // Reporting & Analytics
  const [analyticsData, setAnalyticsData] = useState({
    revenueByMonth: [
      { month: 'Jan', revenue: 320000 },
      { month: 'Feb', revenue: 280000 },
      { month: 'Mar', revenue: 350000 },
      { month: 'Apr', revenue: 310000 },
      { month: 'May', revenue: 380000 },
      { month: 'Jun', revenue: 420000 },
    ],
    productivityByBranch: [
      { branch: 'Mumbai Central', productivity: 92 },
      { branch: 'Delhi NCR', productivity: 88 },
      { branch: 'Bangalore Tech', productivity: 95 },
      { branch: 'Chennai Marina', productivity: 85 },
    ]
  });

  // Security & Control
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    sessionTimeout: 30,
    passwordExpiry: 90,
    lastBackup: '2024-12-18 03:00 AM',
    autoBackup: true
  });

  const [accessLogs, setAccessLogs] = useState([
    { id: 1, user: 'Admin', action: 'Login', timestamp: '2024-12-18 09:00 AM', ip: '192.168.1.1', status: 'Success' },
    { id: 2, user: 'Rajesh Kumar', action: 'Update Branch', timestamp: '2024-12-18 10:30 AM', ip: '192.168.1.5', status: 'Success' },
    { id: 3, user: 'Unknown', action: 'Failed Login', timestamp: '2024-12-18 11:15 AM', ip: '203.0.113.0', status: 'Failed' },
  ]);

  // CRUD Functions for Branches
  const addBranch = (branch) => {
    setBranches([...branches, { ...branch, id: Date.now() }]);
    toast.success('Branch added successfully');
  };

  const updateBranch = (id, updatedBranch) => {
    setBranches(branches.map(b => b.id === id ? { ...b, ...updatedBranch } : b));
    toast.success('Branch updated successfully');
  };

  const deleteBranch = (id) => {
    setBranches(branches.filter(b => b.id !== id));
    toast.success('Branch deleted successfully');
  };

  // CRUD Functions for Employees
  const addEmployee = (employee) => {
    setEmployees([...employees, { ...employee, id: Date.now() }]);
    toast.success('Employee added successfully');
  };

  const updateEmployee = (id, updatedEmployee) => {
    setEmployees(employees.map(e => e.id === id ? { ...e, ...updatedEmployee } : e));
    toast.success('Employee updated successfully');
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(e => e.id !== id));
    toast.success('Employee deleted successfully');
  };

  // CRUD Functions for Customers
  const addCustomer = (customer) => {
    setCustomers([...customers, { ...customer, id: Date.now() }]);
    toast.success('Customer added successfully');
  };

  const updateCustomer = (id, updatedCustomer) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, ...updatedCustomer } : c));
    toast.success('Customer updated successfully');
  };

  const deleteCustomer = (id) => {
    setCustomers(customers.filter(c => c.id !== id));
    toast.success('Customer deleted successfully');
  };

  // CRUD Functions for Appointments
  const addAppointment = (appointment) => {
    setAppointments([...appointments, { ...appointment, id: Date.now() }]);
    toast.success('Appointment scheduled successfully');
  };

  const updateAppointment = (id, updatedAppointment) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, ...updatedAppointment } : a));
    toast.success('Appointment updated successfully');
  };

  const cancelAppointment = (id) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status: 'Cancelled' } : a));
    toast.success('Appointment cancelled');
  };

  // CRUD Functions for Services
  const addService = (service) => {
    setServices([...services, { ...service, id: Date.now() }]);
    toast.success('Service added successfully');
  };

  const updateService = (id, updatedService) => {
    setServices(services.map(s => s.id === id ? { ...s, ...updatedService } : s));
    toast.success('Service updated successfully');
  };

  const deleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
    toast.success('Service deleted successfully');
  };

  // CRUD Functions for Job Cards
  const addJobCard = (jobCard) => {
    setJobCards([...jobCards, { ...jobCard, id: `JC${String(jobCards.length + 1).padStart(3, '0')}` }]);
    toast.success('Job card created successfully');
  };

  const updateJobCard = (id, updatedJobCard) => {
    setJobCards(jobCards.map(jc => jc.id === id ? { ...jc, ...updatedJobCard } : jc));
    toast.success('Job card updated successfully');
  };

  // CRUD Functions for Inventory
  const addInventoryItem = (item) => {
    setInventory([...inventory, { ...item, id: Date.now() }]);
    toast.success('Inventory item added successfully');
  };

  const updateInventoryItem = (id, updatedItem) => {
    setInventory(inventory.map(i => i.id === id ? { ...i, ...updatedItem } : i));
    toast.success('Inventory updated successfully');
  };

  const deleteInventoryItem = (id) => {
    setInventory(inventory.filter(i => i.id !== id));
    toast.success('Inventory item deleted successfully');
  };

  const allocateInventory = (itemId, branchId, quantity) => {
    toast.success(`Allocated ${quantity} units to branch`);
  };

  // CRUD Functions for Invoices
  const addInvoice = (invoice) => {
    setInvoices([...invoices, { ...invoice, id: `INV-${String(invoices.length + 1).padStart(3, '0')}` }]);
    toast.success('Invoice created successfully');
  };

  const updateInvoice = (id, updatedInvoice) => {
    setInvoices(invoices.map(inv => inv.id === id ? { ...inv, ...updatedInvoice } : inv));
    toast.success('Invoice updated successfully');
  };

  const markInvoicePaid = (id) => {
    setInvoices(invoices.map(inv => inv.id === id ? { ...inv, status: 'Paid' } : inv));
    toast.success('Invoice marked as paid');
  };

  // Notification Functions
  const sendNotification = (notification) => {
    setNotifications([{ ...notification, id: Date.now(), date: new Date().toISOString().split('T')[0] }, ...notifications]);
    toast.success('Notification sent successfully');
  };

  const markNotificationRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, status: 'Read' } : n));
  };

  // Security Functions
  const updateSecuritySettings = (settings) => {
    setSecuritySettings({ ...securitySettings, ...settings });
    toast.success('Security settings updated');
  };

  const triggerBackup = () => {
    setSecuritySettings({ ...securitySettings, lastBackup: new Date().toLocaleString() });
    toast.success('Backup initiated successfully');
  };

  const value = {
    // Data
    branches,
    employees,
    customers,
    appointments,
    services,
    jobCards,
    inventory,
    invoices,
    financialStats,
    notifications,
    analyticsData,
    securitySettings,
    accessLogs,
    
    // Branch Functions
    addBranch,
    updateBranch,
    deleteBranch,
    
    // Employee Functions
    addEmployee,
    updateEmployee,
    deleteEmployee,
    
    // Customer Functions
    addCustomer,
    updateCustomer,
    deleteCustomer,
    
    // Appointment Functions
    addAppointment,
    updateAppointment,
    cancelAppointment,
    
    // Service Functions
    addService,
    updateService,
    deleteService,
    
    // Job Card Functions
    addJobCard,
    updateJobCard,
    
    // Inventory Functions
    addInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    allocateInventory,
    
    // Invoice Functions
    addInvoice,
    updateInvoice,
    markInvoicePaid,
    
    // Notification Functions
    sendNotification,
    markNotificationRead,
    
    // Security Functions
    updateSecuritySettings,
    triggerBackup
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}
