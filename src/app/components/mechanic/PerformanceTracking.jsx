import React from 'react';
import { useMechanic } from '../../contexts/MechanicContext';
import { TrendingUp, Clock, Star, CheckCircle, Award, BarChart } from 'lucide-react';

export default function PerformanceTracking() {
  const { performanceMetrics, currentMechanic } = useMechanic();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">Performance Tracking</h1>
        <p className="text-gray-600 text-sm">View your personal performance metrics • {currentMechanic.name}</p>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
        <p className="text-sm text-blue-700">
          🔒 This dashboard shows only your personal performance data. Other technicians' metrics are not visible.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{performanceMetrics.thisMonth.jobsCompleted}</div>
          <div className="text-sm text-gray-600">Jobs Completed</div>
          <div className="text-xs text-green-600 mt-2 font-semibold">This Month</div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{performanceMetrics.thisMonth.avgCompletionTime}</div>
          <div className="text-sm text-gray-600">Avg Completion Time</div>
          <div className="text-xs text-blue-600 mt-2 font-semibold">On Target</div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{performanceMetrics.thisMonth.qualityRating}<span className="text-lg text-gray-500">/5</span></div>
          <div className="text-sm text-gray-600">Quality Rating</div>
          <div className="text-xs text-purple-600 mt-2 font-semibold">Excellent</div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{performanceMetrics.thisMonth.efficiencyRatio}%</div>
          <div className="text-sm text-gray-600">Efficiency Ratio</div>
          <div className="text-xs text-green-600 mt-2 font-semibold">Above Average</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Jobs Completed Trend */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">Jobs Completed (Last 6 Months)</h2>
          <div className="h-48 flex items-end justify-between gap-2">
            {performanceMetrics.trends.jobsCompleted.map((count, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-blue-500 rounded-t" style={{ height: `${(count / 30) * 100}%` }} />
                <div className="text-xs text-gray-600 mt-2">{count}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </div>

        {/* Quality Rating Trend */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">Quality Rating Trend</h2>
          <div className="h-48 flex items-end justify-between gap-2">
            {performanceMetrics.trends.qualityRating.map((rating, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-purple-500 rounded-t" style={{ height: `${(rating / 5) * 100}%` }} />
                <div className="text-xs text-gray-600 mt-2">{rating}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <Star className="w-5 h-5 text-yellow-500" />
            <h3 className="font-semibold text-black">Customer Rating</h3>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{performanceMetrics.thisMonth.customerRating}<span className="text-lg text-gray-500">/5</span></div>
          <div className="text-sm text-gray-600">Based on customer feedback</div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <h3 className="font-semibold text-black">First Pass QC</h3>
          </div>
          <div className="text-3xl font-bold text-black mb-1">{performanceMetrics.thisMonth.firstPassQC}%</div>
          <div className="text-sm text-gray-600">Jobs passing QC first time</div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <Award className="w-5 h-5 text-purple-500" />
            <h3 className="font-semibold text-black">Overall Rank</h3>
          </div>
          <div className="text-3xl font-bold text-black mb-1">3rd</div>
          <div className="text-sm text-gray-600">Out of 12 technicians</div>
        </div>
      </div>
    </div>
  );
}
