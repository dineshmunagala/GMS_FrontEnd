import React, { useState } from 'react';
import { useBranchAdmin } from '../../contexts/BranchAdminContext';
import { toast } from 'sonner';
import { Lock, Clock, Calendar, Users, DollarSign, AlertTriangle, Save, Info } from 'lucide-react';

export default function BranchOverview() {
  const { branchData, updateBranchSettings } = useBranchAdmin();
  const [workingHours, setWorkingHours] = useState(branchData.workingHours);
  const [serviceCapacity, setServiceCapacity] = useState(branchData.serviceCapacity);
  const [pricingControl, setPricingControl] = useState(branchData.pricingControl);
  const [showWarning, setShowWarning] = useState(false);

  const handlePricingChange = (value) => {
    const numValue = parseFloat(value);
    setPricingControl(numValue);
    setShowWarning(Math.abs(numValue) > 10);
  };

  const handleSave = () => {
    const result = updateBranchSettings({
      workingHours,
      serviceCapacity,
      pricingControl
    });

    if (result.requiresApproval) {
      toast.warning(result.message, {
        duration: 5000
      });
    } else if (result.success) {
      toast.success(result.message);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="font-bold text-black">{branchData.name}</h1>
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold border border-blue-200">
            Your Branch
          </span>
        </div>
        <p className="text-gray-600 text-sm">Manage your branch settings and configuration</p>
      </div>

      {/* Branch Info - Read Only */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-black">Branch Information</h2>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Lock className="w-4 h-4" />
            <span>Read-only</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="text-xs text-gray-500 block mb-2">Branch ID</label>
            <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700">
              {branchData.id}
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-2">Branch Code</label>
            <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700">
              {branchData.code}
            </div>
          </div>
          <div className="col-span-2">
            <label className="text-xs text-gray-500 block mb-2">Address</label>
            <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700">
              {branchData.address}
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-2">Region</label>
            <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700">
              {branchData.region}
            </div>
          </div>
        </div>
      </div>

      {/* Editable Settings */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Working Hours */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-black">Working Hours</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 block mb-2">Opening Time</label>
              <input
                type="time"
                value={workingHours.start}
                onChange={(e) => setWorkingHours({ ...workingHours, start: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-2">Closing Time</label>
              <input
                type="time"
                value={workingHours.end}
                onChange={(e) => setWorkingHours({ ...workingHours, end: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Service Capacity */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-bold text-black">Service Capacity</h3>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-2">Daily Vehicle Capacity</label>
            <input
              type="number"
              value={serviceCapacity}
              onChange={(e) => setServiceCapacity(parseInt(e.target.value))}
              min="1"
              max="100"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-2">Maximum vehicles your branch can service per day</p>
          </div>
        </div>
      </div>

      {/* Pricing Controls */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="font-bold text-black">Pricing Controls</h3>
        </div>

        <div>
          <label className="text-xs text-gray-500 block mb-3">Price Adjustment (%)</label>
          <div className="flex items-center gap-4 mb-4">
            <input
              type="range"
              min="-20"
              max="20"
              step="1"
              value={pricingControl}
              onChange={(e) => handlePricingChange(e.target.value)}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ef4444 0%, #eab308 50%, #22c55e 100%)`
              }}
            />
            <div className={`text-2xl font-bold min-w-[80px] text-center ${
              pricingControl > 10 ? 'text-red-600' : 
              pricingControl < -10 ? 'text-red-600' : 
              'text-gray-900'
            }`}>
              {pricingControl > 0 ? '+' : ''}{pricingControl}%
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
            <span>-20% (Discount)</span>
            <span>0% (Base)</span>
            <span>+20% (Premium)</span>
          </div>

          {showWarning && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="text-sm font-semibold text-yellow-900 mb-1">Approval Required</div>
                <div className="text-xs text-yellow-700">
                  Price changes greater than ±10% require approval from Super Admin. 
                  Your changes will be submitted for review.
                </div>
              </div>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3 mt-4">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1 text-xs text-blue-700">
              Pricing adjustments up to ±10% can be applied immediately. 
              Changes beyond this range will require Super Admin approval and may take 24-48 hours.
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center justify-end gap-4">
        <button
          onClick={() => {
            setWorkingHours(branchData.workingHours);
            setServiceCapacity(branchData.serviceCapacity);
            setPricingControl(branchData.pricingControl);
            setShowWarning(false);
            toast.info('Changes discarded');
          }}
          className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Discard Changes
        </button>
        <button
          onClick={handleSave}
          disabled={showWarning}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
            showWarning
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-black text-white hover:bg-gray-900 hover:shadow-lg'
          }`}
        >
          <Save className="w-5 h-5" />
          {showWarning ? 'Submit for Approval' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}