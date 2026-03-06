import React, { useState } from 'react';
import { useDashboard } from '../../contexts/DashboardContext';
import { toast } from 'sonner';
import { X, Check, ChevronRight, ChevronLeft, MapPin, Building2, Settings as SettingsIcon, Tag, FileCheck } from 'lucide-react';

export default function BranchCreationWizard({ onClose }) {
  const { addBranch } = useDashboard();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    branchName: '',
    branchCode: '',
    category: '',
    parentBranch: '',
    status: 'Active',
    description: '',
    
    // Step 2: Contact & Location
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    email: '',
    gst: '',
    pan: '',
    tan: '',
    
    // Step 3: Operational Config
    workingDays: [],
    startTime: '09:00',
    endTime: '18:00',
    breakDuration: '60',
    serviceCapacity: '20',
    holidays: [],
    shiftType: 'single',
    
    // Step 4: Services & Pricing
    services: [],
    partsMarkup: 15,
    laborRate: 500,
    maxDiscount: 10,
    taxType: 'gst'
  });

  const steps = [
    { number: 1, title: 'Basic Info', icon: Building2 },
    { number: 2, title: 'Contact & Location', icon: MapPin },
    { number: 3, title: 'Operations', icon: SettingsIcon },
    { number: 4, title: 'Services & Pricing', icon: Tag },
    { number: 5, title: 'Review', icon: FileCheck }
  ];

  const categories = ['Main Branch', 'Franchise', 'Sub-Branch', 'Department'];
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const services = [
    'General Service', 'Oil Change', 'Brake Service', 'Tire Rotation', 
    'Engine Diagnostics', 'AC Service', 'Battery Replacement', 'Wheel Alignment',
    'Transmission Service', 'Detailing', 'Paint & Body Work', 'Insurance Claims'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    addBranch(formData);
    toast.success('Branch created successfully!');
    onClose();
  };

  const toggleDay = (day) => {
    const days = [...formData.workingDays];
    const index = days.indexOf(day);
    if (index > -1) {
      days.splice(index, 1);
    } else {
      days.push(day);
    }
    handleInputChange('workingDays', days);
  };

  const toggleService = (service) => {
    const servs = [...formData.services];
    const index = servs.indexOf(service);
    if (index > -1) {
      servs.splice(index, 1);
    } else {
      servs.push(service);
    }
    handleInputChange('services', servs);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">BRANCH NAME *</label>
                <input
                  type="text"
                  value={formData.branchName}
                  onChange={(e) => handleInputChange('branchName', e.target.value)}
                  placeholder="e.g., Mumbai Main Branch"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">BRANCH CODE *</label>
                <input
                  type="text"
                  value={formData.branchCode}
                  onChange={(e) => handleInputChange('branchCode', e.target.value)}
                  placeholder="e.g., MUM-MAIN-01"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Auto-suggested based on location</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">CATEGORY *</label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">PARENT BRANCH</label>
                <select
                  value={formData.parentBranch}
                  onChange={(e) => handleInputChange('parentBranch', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                  disabled={formData.category !== 'Sub-Branch'}
                >
                  <option value="">None (Main Branch)</option>
                  <option value="BR-001">Mumbai Main Branch</option>
                  <option value="BR-002">Delhi Central</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">STATUS *</label>
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Under Setup">Under Setup</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">DESCRIPTION</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Brief description of the branch..."
                rows="4"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">FULL ADDRESS *</label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Street address, area, landmark..."
                rows="3"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">CITY *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="e.g., Mumbai"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">STATE *</label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  placeholder="e.g., Maharashtra"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">PINCODE *</label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={(e) => handleInputChange('pincode', e.target.value)}
                  placeholder="e.g., 400001"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">PHONE NUMBER *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">EMAIL ADDRESS *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="branch@garageos.com"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">GST NUMBER</label>
                <input
                  type="text"
                  value={formData.gst}
                  onChange={(e) => handleInputChange('gst', e.target.value)}
                  placeholder="22AAAAA0000A1Z5"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">PAN NUMBER</label>
                <input
                  type="text"
                  value={formData.pan}
                  onChange={(e) => handleInputChange('pan', e.target.value)}
                  placeholder="AAAAA0000A"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">TAN NUMBER</label>
                <input
                  type="text"
                  value={formData.tan}
                  onChange={(e) => handleInputChange('tan', e.target.value)}
                  placeholder="AAAA00000A"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Map Integration:</strong> Click on the map to set precise location coordinates
              </p>
              <div className="mt-3 bg-gray-200 rounded-lg h-48 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-gray-400" />
                <span className="ml-2 text-gray-500">Map Placeholder</span>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-3">WORKING DAYS *</label>
              <div className="grid grid-cols-4 gap-3">
                {daysOfWeek.map(day => (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all ${
                      formData.workingDays.includes(day)
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">START TIME *</label>
                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => handleInputChange('startTime', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">END TIME *</label>
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => handleInputChange('endTime', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">BREAK DURATION (minutes) *</label>
                <input
                  type="number"
                  value={formData.breakDuration}
                  onChange={(e) => handleInputChange('breakDuration', e.target.value)}
                  placeholder="60"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">SERVICE CAPACITY (per day) *</label>
                <input
                  type="number"
                  value={formData.serviceCapacity}
                  onChange={(e) => handleInputChange('serviceCapacity', e.target.value)}
                  placeholder="20"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">SHIFT TYPE *</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleInputChange('shiftType', 'single')}
                  className={`px-6 py-4 rounded-lg border-2 text-sm font-medium transition-all ${
                    formData.shiftType === 'single'
                      ? 'bg-[#C5FF4D] border-[#C5FF4D] text-black'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  Single Shift
                </button>
                <button
                  onClick={() => handleInputChange('shiftType', 'multi')}
                  className={`px-6 py-4 rounded-lg border-2 text-sm font-medium transition-all ${
                    formData.shiftType === 'multi'
                      ? 'bg-[#C5FF4D] border-[#C5FF4D] text-black'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  Multi Shift
                </button>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-3">SERVICE CATALOG *</label>
              <div className="grid grid-cols-3 gap-3 max-h-64 overflow-y-auto p-1">
                {services.map(service => (
                  <button
                    key={service}
                    onClick={() => toggleService(service)}
                    className={`px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all text-left ${
                      formData.services.includes(service)
                        ? 'bg-[#C5FF4D] border-[#C5FF4D] text-black'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                PARTS MARKUP: {formData.partsMarkup}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.partsMarkup}
                onChange={(e) => handleInputChange('partsMarkup', e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#C5FF4D]"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">LABOR RATE (₹/hour) *</label>
                <input
                  type="number"
                  value={formData.laborRate}
                  onChange={(e) => handleInputChange('laborRate', e.target.value)}
                  placeholder="500"
                  min="100"
                  max="10000"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">MAX DISCOUNT (%) *</label>
                <input
                  type="number"
                  value={formData.maxDiscount}
                  onChange={(e) => handleInputChange('maxDiscount', e.target.value)}
                  placeholder="10"
                  min="0"
                  max="50"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">TAX TYPE *</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleInputChange('taxType', 'gst')}
                  className={`px-6 py-4 rounded-lg border-2 text-sm font-medium transition-all ${
                    formData.taxType === 'gst'
                      ? 'bg-[#C5FF4D] border-[#C5FF4D] text-black'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <div>GST (CGST + SGST)</div>
                  <div className="text-xs text-gray-500 mt-1">For intra-state transactions</div>
                </button>
                <button
                  onClick={() => handleInputChange('taxType', 'igst')}
                  className={`px-6 py-4 rounded-lg border-2 text-sm font-medium transition-all ${
                    formData.taxType === 'igst'
                      ? 'bg-[#C5FF4D] border-[#C5FF4D] text-black'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <div>IGST</div>
                  <div className="text-xs text-gray-500 mt-1">For inter-state transactions</div>
                </button>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-green-800 font-medium">
                ✓ Review all details before submission. You can edit later from branch settings.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Basic Info Summary */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-bold text-black mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  Basic Information
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">Branch Name:</span>
                    <p className="font-medium text-black">{formData.branchName || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Branch Code:</span>
                    <p className="font-medium text-black">{formData.branchCode || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Category:</span>
                    <p className="font-medium text-black">{formData.category || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Status:</span>
                    <p className="font-medium text-black">{formData.status}</p>
                  </div>
                </div>
              </div>

              {/* Location Summary */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-bold text-black mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Location & Contact
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">City:</span>
                    <p className="font-medium text-black">{formData.city || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">State:</span>
                    <p className="font-medium text-black">{formData.state || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Phone:</span>
                    <p className="font-medium text-black">{formData.phone || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <p className="font-medium text-black">{formData.email || 'Not set'}</p>
                  </div>
                </div>
              </div>

              {/* Operations Summary */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-bold text-black mb-4 flex items-center gap-2">
                  <SettingsIcon className="w-5 h-5" />
                  Operations
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">Working Days:</span>
                    <p className="font-medium text-black">{formData.workingDays.length || 0} days selected</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Working Hours:</span>
                    <p className="font-medium text-black">{formData.startTime} - {formData.endTime}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Service Capacity:</span>
                    <p className="font-medium text-black">{formData.serviceCapacity} vehicles/day</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Shift Type:</span>
                    <p className="font-medium text-black capitalize">{formData.shiftType}</p>
                  </div>
                </div>
              </div>

              {/* Pricing Summary */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-bold text-black mb-4 flex items-center gap-2">
                  <Tag className="w-5 h-5" />
                  Services & Pricing
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">Services:</span>
                    <p className="font-medium text-black">{formData.services.length} services selected</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Parts Markup:</span>
                    <p className="font-medium text-black">{formData.partsMarkup}%</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Labor Rate:</span>
                    <p className="font-medium text-black">₹{formData.laborRate}/hour</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Max Discount:</span>
                    <p className="font-medium text-black">{formData.maxDiscount}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Confirmation Checkboxes */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5 space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gray-300" />
                <span className="text-sm text-gray-700">
                  I confirm that all information provided is accurate and complete
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gray-300" />
                <span className="text-sm text-gray-700">
                  I have verified GST, PAN, and TAN details (if applicable)
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gray-300" />
                <span className="text-sm text-gray-700">
                  I understand this action will create a new branch in the system
                </span>
              </label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
      <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="font-bold text-black">Create New Branch</h2>
            <p className="text-sm text-gray-600 mt-1">Step {currentStep} of 5</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;
              
              return (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                      isCompleted ? 'bg-green-500 border-green-500' :
                      isActive ? 'bg-[#C5FF4D] border-[#C5FF4D]' :
                      'bg-white border-gray-300'
                    }`}>
                      {isCompleted ? (
                        <Check className="w-6 h-6 text-white" />
                      ) : (
                        <Icon className={`w-6 h-6 ${isActive ? 'text-black' : 'text-gray-400'}`} />
                      )}
                    </div>
                    <span className={`text-xs font-medium ${isActive ? 'text-black' : 'text-gray-500'}`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {renderStepContent()}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
              currentStep === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-200'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Save as Draft
            </button>
            {currentStep < 5 ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#2563EB] text-white rounded-lg font-medium hover:bg-[#1D4ED8] transition-colors"
              >
                Next Step
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-5 py-2.5 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
              >
                <Check className="w-4 h-4" />
                Create Branch
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}