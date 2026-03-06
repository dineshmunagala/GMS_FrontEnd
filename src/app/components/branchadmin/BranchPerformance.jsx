import React, { useState } from 'react';
import { useBranchAdmin } from '../../contexts/BranchAdminContext';
import { toast } from 'sonner';
import { TrendingUp, DollarSign, Star, Clock, Users, Download, Calendar } from 'lucide-react';

export default function BranchPerformance() {
  const { kpis } = useBranchAdmin();
  const [dateRange, setDateRange] = useState('month');

  const handleExport = () => {
    toast.success('Performance report exported successfully');
  };

  // Mock chart data
  const jobsRevenueData = [
    { month: 'Jul', jobs: 180, revenue: 1200000 },
    { month: 'Aug', jobs: 195, revenue: 1350000 },
    { month: 'Sep', jobs: 210, revenue: 1500000 },
    { month: 'Oct', jobs: 225, revenue: 1650000 },
    { month: 'Nov', jobs: 240, revenue: 1750000 },
    { month: 'Dec', jobs: 248, revenue: 1850000 }
  ];

  const techUtilizationData = [
    { name: 'Rajesh Kumar', utilization: 92 },
    { name: 'Amit Patel', utilization: 88 },
    { name: 'Vikas Singh', utilization: 85 },
    { name: 'Rohan Gupta', utilization: 90 },
    { name: 'Sanjay Verma', utilization: 83 }
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-bold text-black mb-2">Branch Performance</h1>
            <p className="text-gray-600 text-sm">Track KPIs and analytics for your branch</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1">
              <button
                onClick={() => setDateRange('week')}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                  dateRange === 'week' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setDateRange('month')}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                  dateRange === 'month' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setDateRange('year')}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                  dateRange === 'year' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Year
              </button>
            </div>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
            >
              <Download className="w-5 h-5" />
              Export PDF
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded">+12%</span>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{kpis.totalJobs}</div>
          <div className="text-sm text-gray-600">Total Jobs</div>
          <div className="text-xs text-gray-500 mt-1">This month</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded">+8%</span>
          </div>
          <div className="text-3xl font-bold text-black mb-1">₹{(kpis.revenue / 100000).toFixed(1)}L</div>
          <div className="text-sm text-gray-600">Revenue</div>
          <div className="text-xs text-gray-500 mt-1">This month</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded">+0.2</span>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{kpis.customerSatisfaction}/5</div>
          <div className="text-sm text-gray-600">Customer Satisfaction</div>
          <div className="text-xs text-gray-500 mt-1">Average rating</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded">+3%</span>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{kpis.onTimeDelivery}%</div>
          <div className="text-sm text-gray-600">On-time Delivery</div>
          <div className="text-xs text-gray-500 mt-1">This month</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded">+5%</span>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{kpis.technicianUtilization}%</div>
          <div className="text-sm text-gray-600">Technician Utilization</div>
          <div className="text-xs text-gray-500 mt-1">This month</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Jobs vs Revenue Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-black mb-6">Jobs vs Revenue Trend</h3>
          <div className="space-y-4">
            {jobsRevenueData.map((data, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700">{data.month}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-blue-600 font-semibold">{data.jobs} jobs</span>
                    <span className="text-green-600 font-semibold">₹{(data.revenue / 100000).toFixed(1)}L</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div 
                    className="h-2 bg-blue-500 rounded-full transition-all"
                    style={{ width: `${(data.jobs / 300) * 100}%` }}
                  />
                  <div 
                    className="h-2 bg-green-500 rounded-full transition-all"
                    style={{ width: `${(data.revenue / 2000000) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span className="text-xs text-gray-600">Jobs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-xs text-gray-600">Revenue</span>
            </div>
          </div>
        </div>

        {/* Technician Utilization Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-black mb-6">Technician Utilization</h3>
          <div className="space-y-5">
            {techUtilizationData.map((tech, index) => (
              <div key={index}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-medium text-gray-700">{tech.name}</span>
                  <span className="font-bold text-black">{tech.utilization}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${
                      tech.utilization >= 90 ? 'bg-green-500' :
                      tech.utilization >= 80 ? 'bg-blue-500' :
                      'bg-yellow-500'
                    }`}
                    style={{ width: `${tech.utilization}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-xs text-gray-600">≥90%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span className="text-xs text-gray-600">80-89%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <span className="text-xs text-gray-600">&lt;80%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Insights */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
          <div className="text-sm text-blue-700 font-semibold mb-2">Top Performing Service</div>
          <div className="text-2xl font-bold text-blue-900 mb-1">Engine Diagnostics</div>
          <div className="text-sm text-blue-600">82 jobs completed this month</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
          <div className="text-sm text-green-700 font-semibold mb-2">Peak Hours</div>
          <div className="text-2xl font-bold text-green-900 mb-1">10 AM - 2 PM</div>
          <div className="text-sm text-green-600">65% of daily traffic</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
          <div className="text-sm text-purple-700 font-semibold mb-2">Average Job Value</div>
          <div className="text-2xl font-bold text-purple-900 mb-1">₹7,460</div>
          <div className="text-sm text-purple-600">+₹320 from last month</div>
        </div>
      </div>
    </div>
  );
}
