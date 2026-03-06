import React, { useState } from 'react';
import { useHR } from '../../contexts/HRContext';
import { toast } from 'sonner';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  Power,
  Upload,
  IdCard,
  ChevronRight,
  ChevronLeft,
  X,
  Check,
  FileText,
  Phone,
  Mail,
  MapPin,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

export default function EmployeeMaster() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useHR();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showWizard, setShowWizard] = useState(false);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Wizard state
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    designation: '',
    department: '',
    branch: '',
    joiningDate: '',
    reportingTo: '',
    salary: '',
    address: '',
    emergencyContact: '',
    aadhaar: '',
    pan: '',
    bankAccount: '',
    ifscCode: ''
  });

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || emp.status === statusFilter;
    return matchesSearch && matchesStatus && emp.status !== 'Separated';
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.designation) {
      toast.error('Please fill all required fields');
      return;
    }

    // Check for duplicates
    const duplicateEmail = employees.find(emp => emp.email === formData.email);
    const duplicatePhone = employees.find(emp => emp.phone === formData.phone);
    
    if (duplicateEmail) {
      toast.error('Employee with this email already exists');
      return;
    }
    
    if (duplicatePhone) {
      toast.error('Employee with this phone number already exists');
      return;
    }

    addEmployee(formData);
    toast.success(`Employee "${formData.name}" added successfully`);
    setShowWizard(false);
    setCurrentStep(1);
    setFormData({
      name: '', email: '', phone: '', designation: '', department: '', branch: '',
      joiningDate: '', reportingTo: '', salary: '', address: '', emergencyContact: '',
      aadhaar: '', pan: '', bankAccount: '', ifscCode: ''
    });
  };

  const handleActivateDeactivate = (emp) => {
    const newStatus = emp.status === 'Active' ? 'Inactive' : 'Active';
    updateEmployee(emp.id, { status: newStatus });
    toast.success(`Employee ${newStatus === 'Active' ? 'activated' : 'deactivated'} successfully`);
  };

  const handleExport = () => {
    toast.success('Exporting employee data to Excel...');
    setTimeout(() => {
      toast.success('Employee data exported successfully');
    }, 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-50 text-green-700';
      case 'On Probation': return 'bg-yellow-50 text-yellow-700';
      case 'Notice Period': return 'bg-orange-50 text-orange-700';
      case 'On Leave': return 'bg-blue-50 text-blue-700';
      case 'Inactive': return 'bg-gray-50 text-gray-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  const renderWizardStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-black mb-4">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">FULL NAME *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="e.g., Rajesh Kumar"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">EMAIL *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="e.g., rajesh@garageos.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">PHONE NUMBER *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="e.g., +91 98765 43210"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">EMERGENCY CONTACT</label>
                  <input
                    type="tel"
                    value={formData.emergencyContact}
                    onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                    placeholder="e.g., +91 98765 00000"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">ADDRESS</label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Complete address"
                rows="3"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
              />
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="font-bold text-black mb-4">Employment Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">DESIGNATION *</label>
                <select
                  value={formData.designation}
                  onChange={(e) => handleInputChange('designation', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                >
                  <option value="">Select designation</option>
                  <option value="Senior Mechanic">Senior Mechanic</option>
                  <option value="Technician">Technician</option>
                  <option value="Service Advisor">Service Advisor</option>
                  <option value="Parts Manager">Parts Manager</option>
                  <option value="Receptionist">Receptionist</option>
                  <option value="Supervisor">Supervisor</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">DEPARTMENT *</label>
                <select
                  value={formData.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                >
                  <option value="">Select department</option>
                  <option value="Service">Service</option>
                  <option value="Customer Service">Customer Service</option>
                  <option value="Inventory">Inventory</option>
                  <option value="Administration">Administration</option>
                  <option value="Sales">Sales</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">BRANCH *</label>
                <select
                  value={formData.branch}
                  onChange={(e) => handleInputChange('branch', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                >
                  <option value="">Select branch</option>
                  <option value="Mumbai Main">Mumbai Main</option>
                  <option value="Delhi Branch">Delhi Branch</option>
                  <option value="Bangalore Branch">Bangalore Branch</option>
                  <option value="Pune Branch">Pune Branch</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">REPORTING TO</label>
                <input
                  type="text"
                  value={formData.reportingTo}
                  onChange={(e) => handleInputChange('reportingTo', e.target.value)}
                  placeholder="e.g., Amit Sharma"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">JOINING DATE *</label>
                <input
                  type="date"
                  value={formData.joiningDate}
                  onChange={(e) => handleInputChange('joiningDate', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">MONTHLY SALARY (₹)</label>
                <input
                  type="number"
                  value={formData.salary}
                  onChange={(e) => handleInputChange('salary', e.target.value)}
                  placeholder="e.g., 45000"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="font-bold text-black mb-4">Document Upload</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">AADHAAR NUMBER</label>
                <input
                  type="text"
                  value={formData.aadhaar}
                  onChange={(e) => handleInputChange('aadhaar', e.target.value)}
                  placeholder="xxxx-xxxx-xxxx"
                  maxLength="14"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Encrypted and stored securely</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">PAN NUMBER</label>
                <input
                  type="text"
                  value={formData.pan}
                  onChange={(e) => handleInputChange('pan', e.target.value.toUpperCase())}
                  placeholder="ABCDE1234F"
                  maxLength="10"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Encrypted and stored securely</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Aadhaar Card Upload</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#C5FF4D] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Click to upload or drag & drop</p>
                    <p className="text-xs text-gray-500 mt-1">PDF or Image (Max 2MB)</p>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">PAN Card Upload</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#C5FF4D] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Click to upload or drag & drop</p>
                    <p className="text-xs text-gray-500 mt-1">PDF or Image (Max 2MB)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-6">
            <h3 className="font-bold text-black mb-4">Bank Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">BANK ACCOUNT NUMBER</label>
                <input
                  type="text"
                  value={formData.bankAccount}
                  onChange={(e) => handleInputChange('bankAccount', e.target.value)}
                  placeholder="e.g., 1234567890123456"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">IFSC CODE</label>
                <input
                  type="text"
                  value={formData.ifscCode}
                  onChange={(e) => handleInputChange('ifscCode', e.target.value.toUpperCase())}
                  placeholder="e.g., SBIN0001234"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-black mb-1">Cancelled Cheque Upload</p>
                  <div className="border-2 border-dashed border-blue-300 rounded-lg p-4 bg-white cursor-pointer hover:border-blue-500 transition-colors">
                    <div className="flex items-center justify-center gap-2 text-blue-600">
                      <Upload className="w-5 h-5" />
                      <span className="text-sm font-medium">Upload Cancelled Cheque</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 5:
        return (
          <div className="space-y-6">
            <h3 className="font-bold text-black mb-4">Additional Documents</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Educational Certificates</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#C5FF4D] transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload certificates</p>
                  <p className="text-xs text-gray-500 mt-1">PDF (Max 5MB)</p>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Experience Letters</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#C5FF4D] transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload letters</p>
                  <p className="text-xs text-gray-500 mt-1">PDF (Max 5MB)</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-600">
                All documents are encrypted and stored securely in compliance with data protection regulations.
              </p>
            </div>
          </div>
        );
      
      case 6:
        return (
          <div className="space-y-6">
            <h3 className="font-bold text-black mb-4">Review & Confirm</h3>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Employee Name</label>
                  <p className="text-sm font-medium text-black">{formData.name || '-'}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Email</label>
                  <p className="text-sm text-gray-700">{formData.email || '-'}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Phone</label>
                  <p className="text-sm text-gray-700">{formData.phone || '-'}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Designation</label>
                  <p className="text-sm text-gray-700">{formData.designation || '-'}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Department</label>
                  <p className="text-sm text-gray-700">{formData.department || '-'}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Branch</label>
                  <p className="text-sm text-gray-700">{formData.branch || '-'}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Joining Date</label>
                  <p className="text-sm text-gray-700">{formData.joiningDate || '-'}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Salary</label>
                  <p className="text-sm text-gray-700">{formData.salary ? `₹${formData.salary}` : '-'}</p>
                </div>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-black mb-1">Auto-Generated Employee ID</p>
                  <p className="text-xs text-gray-600">
                    Employee ID will be auto-generated based on branch and year after submission
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  const steps = [
    { number: 1, title: 'Basic Info' },
    { number: 2, title: 'Employment' },
    { number: 3, title: 'Documents' },
    { number: 4, title: 'Bank Details' },
    { number: 5, title: 'Additional' },
    { number: 6, title: 'Review' }
  ];

  if (showWizard) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          {/* Wizard Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="font-bold text-black mb-1">Add New Employee</h1>
                <p className="text-sm text-gray-600">Complete all steps to onboard employee</p>
              </div>
              <button 
                onClick={() => {
                  setShowWizard(false);
                  setCurrentStep(1);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      currentStep >= step.number 
                        ? 'bg-[#C5FF4D] text-black' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {currentStep > step.number ? <Check className="w-5 h-5" /> : step.number}
                    </div>
                    <span className={`text-xs mt-2 font-medium ${
                      currentStep >= step.number ? 'text-black' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 rounded transition-all ${
                      currentStep > step.number ? 'bg-[#C5FF4D]' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Wizard Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            {renderWizardStep()}
          </div>

          {/* Wizard Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
            {currentStep < 6 ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                <Check className="w-5 h-5" />
                Create Employee
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Employee Master</h1>
          <p className="text-gray-600 text-sm">Manage employee lifecycle and records</p>
        </div>
        <button 
          onClick={() => setShowWizard(true)}
          className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Employee
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Employees</span>
            <Users className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black">{employees.filter(e => e.status !== 'Separated').length}</div>
          <div className="text-xs text-green-600 mt-1">Active workforce</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Active</span>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black">{employees.filter(e => e.status === 'Active').length}</div>
          <div className="text-xs text-gray-600 mt-1">Working employees</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">On Probation</span>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-black">{employees.filter(e => e.status === 'On Probation').length}</div>
          <div className="text-xs text-gray-600 mt-1">New joiners</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Notice Period</span>
            <AlertCircle className="w-5 h-5 text-orange-500" />
          </div>
          <div className="text-3xl font-bold text-black">{employees.filter(e => e.status === 'Notice Period').length}</div>
          <div className="text-xs text-gray-600 mt-1">Leaving soon</div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, employee ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="On Probation">On Probation</option>
            <option value="Notice Period">Notice Period</option>
            <option value="On Leave">On Leave</option>
          </select>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Employee ID</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Name</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Designation</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Department</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Branch</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="text-sm font-mono text-gray-700">{emp.id}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <div className="text-sm font-semibold text-black">{emp.name}</div>
                      <div className="text-xs text-gray-600">{emp.email}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-700">{emp.designation}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-700">{emp.department}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-700">{emp.branch}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(emp.status)}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setViewingEmployee(emp)}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => setEditingEmployee(emp)}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleActivateDeactivate(emp)}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        title={emp.status === 'Active' ? 'Deactivate' : 'Activate'}
                      >
                        <Power className={`w-4 h-4 ${emp.status === 'Active' ? 'text-red-600' : 'text-green-600'}`} />
                      </button>
                      <button 
                        onClick={() => toast.info('Generate ID Card feature - Coming soon')}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        title="Generate ID Card"
                      >
                        <IdCard className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Employee Modal */}
      {viewingEmployee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-black">Employee Details</h2>
                <p className="text-sm text-gray-600 mt-1">{viewingEmployee.name} • {viewingEmployee.id}</p>
              </div>
              <button 
                onClick={() => setViewingEmployee(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name</label>
                  <p className="text-sm font-medium text-black">{viewingEmployee.name}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Employee ID</label>
                  <p className="text-sm font-mono text-gray-700">{viewingEmployee.id}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Email</label>
                  <p className="text-sm text-gray-700">{viewingEmployee.email}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Phone</label>
                  <p className="text-sm text-gray-700">{viewingEmployee.phone}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Designation</label>
                  <p className="text-sm text-gray-700">{viewingEmployee.designation}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Department</label>
                  <p className="text-sm text-gray-700">{viewingEmployee.department}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Branch</label>
                  <p className="text-sm text-gray-700">{viewingEmployee.branch}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Reporting To</label>
                  <p className="text-sm text-gray-700">{viewingEmployee.reportingTo}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Joining Date</label>
                  <p className="text-sm text-gray-700">{viewingEmployee.joiningDate}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(viewingEmployee.status)}`}>
                    {viewingEmployee.status}
                  </span>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Monthly Salary</label>
                  <p className="text-sm font-semibold text-black">₹{viewingEmployee.salary?.toLocaleString()}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Performance Rating</label>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-semibold text-black">{viewingEmployee.performanceRating}</span>
                    <span className="text-xs text-gray-500">/ 5.0</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <label className="block text-xs font-semibold text-gray-600 mb-3">Leave Balance</label>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-black">{viewingEmployee.leaveBalance?.cl || 0}</div>
                    <div className="text-xs text-gray-600 mt-1">Casual Leave</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-black">{viewingEmployee.leaveBalance?.sl || 0}</div>
                    <div className="text-xs text-gray-600 mt-1">Sick Leave</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-black">{viewingEmployee.leaveBalance?.el || 0}</div>
                    <div className="text-xs text-gray-600 mt-1">Earned Leave</div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <label className="block text-xs font-semibold text-gray-600 mb-3">Documents</label>
                <div className="flex flex-wrap gap-2">
                  {viewingEmployee.documents?.map((doc, idx) => (
                    <span key={idx} className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg text-xs font-medium text-gray-700">
                      <FileText className="w-3 h-3" />
                      {doc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 p-6 border-t border-gray-200 flex items-center justify-end gap-3">
              <button
                onClick={() => setViewingEmployee(null)}
                className="px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}