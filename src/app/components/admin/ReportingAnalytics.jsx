import React from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { BarChart3, TrendingUp, Download } from 'lucide-react';

export default function ReportingAnalytics() {
  const { analyticsData } = useAdmin();

  const maxRevenue = Math.max(...analyticsData.revenueByMonth.map(d => d.revenue));

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-black mb-2">Reporting & Analytics</h1>
          <p className="text-gray-600 text-sm">Revenue analysis, productivity reports, and trends</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 font-semibold shadow-lg">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-4">
            <BarChart3 className="w-6 h-6 text-indigo-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">₹{(maxRevenue / 100000).toFixed(1)}L</div>
          <div className="text-sm text-gray-600">Peak Revenue</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">+15%</div>
          <div className="text-sm text-gray-600">Growth Rate</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <BarChart3 className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">95%</div>
          <div className="text-sm text-gray-600">Best Branch</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">6</div>
          <div className="text-sm text-gray-600">Months Tracked</div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-bold text-black mb-6">Revenue Analysis (6 Months)</h2>
        <div className="space-y-4">
          {analyticsData.revenueByMonth.map((data, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-20 text-sm font-semibold text-gray-700">{data.month}</div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-end pr-3 text-white text-xs font-semibold transition-all duration-500"
                    style={{ width: `${(data.revenue / maxRevenue) * 100}%` }}
                  >
                    ₹{(data.revenue / 100000).toFixed(1)}L
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Productivity by Branch */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-bold text-black mb-6">Productivity by Branch</h2>
        <div className="space-y-4">
          {analyticsData.productivityByBranch.map((data, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-40 text-sm font-semibold text-gray-700">{data.branch}</div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                  <div 
                    className={`h-full flex items-center justify-end pr-3 text-white text-xs font-semibold transition-all duration-500 ${
                      data.productivity >= 95 ? 'bg-green-500' :
                      data.productivity >= 90 ? 'bg-blue-500' :
                      data.productivity >= 85 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${data.productivity}%` }}
                  >
                    {data.productivity}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
