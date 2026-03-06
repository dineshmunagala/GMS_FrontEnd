import React from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import { Shield, Lock, Database, Activity, AlertCircle } from 'lucide-react';

export default function SecurityControl() {
  const { securitySettings, accessLogs, updateSecuritySettings, triggerBackup } = useAdmin();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">Security & Control</h1>
        <p className="text-gray-600 text-sm">Access permissions, monitor activities, and data backup</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-teal-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{securitySettings.twoFactorAuth ? 'ON' : 'OFF'}</div>
          <div className="text-sm text-gray-600">2FA Status</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{securitySettings.sessionTimeout}m</div>
          <div className="text-sm text-gray-600">Session Timeout</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <Database className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{securitySettings.autoBackup ? 'ON' : 'OFF'}</div>
          <div className="text-sm text-gray-600">Auto Backup</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <Activity className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-black mb-1">{accessLogs.length}</div>
          <div className="text-sm text-gray-600">Access Logs</div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-bold text-black mb-6">Security Settings</h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-6 border-b border-gray-200">
            <div>
              <div className="font-semibold text-black mb-1">Two-Factor Authentication</div>
              <div className="text-sm text-gray-600">Add an extra layer of security to your account</div>
            </div>
            <button 
              onClick={() => updateSecuritySettings({ twoFactorAuth: !securitySettings.twoFactorAuth })}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                securitySettings.twoFactorAuth 
                  ? 'bg-green-50 text-green-700 border-2 border-green-500' 
                  : 'bg-gray-100 text-gray-700 border-2 border-gray-300'
              }`}
            >
              {securitySettings.twoFactorAuth ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          <div className="flex items-center justify-between pb-6 border-b border-gray-200">
            <div>
              <div className="font-semibold text-black mb-1">Auto Backup</div>
              <div className="text-sm text-gray-600">Automatically backup data every day at 3:00 AM</div>
              <div className="text-xs text-gray-500 mt-1">Last backup: {securitySettings.lastBackup}</div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => updateSecuritySettings({ autoBackup: !securitySettings.autoBackup })}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  securitySettings.autoBackup 
                    ? 'bg-green-50 text-green-700 border-2 border-green-500' 
                    : 'bg-gray-100 text-gray-700 border-2 border-gray-300'
                }`}
              >
                {securitySettings.autoBackup ? 'Enabled' : 'Disabled'}
              </button>
              <button 
                onClick={triggerBackup}
                className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-900"
              >
                <Database className="w-4 h-4" />
                Backup Now
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-black mb-1">Session Timeout</div>
              <div className="text-sm text-gray-600">Auto logout after inactivity</div>
            </div>
            <select 
              value={securitySettings.sessionTimeout}
              onChange={(e) => updateSecuritySettings({ sessionTimeout: parseInt(e.target.value) })}
              className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="120">2 hours</option>
            </select>
          </div>
        </div>
      </div>

      {/* Access Logs */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="font-bold text-black">Access Logs</h2>
          <p className="text-sm text-gray-600 mt-1">Monitor user activities and security events</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">User</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Action</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Timestamp</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">IP Address</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {accessLogs.map(log => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-black">{log.user}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{log.action}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{log.timestamp}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{log.ip}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                    log.status === 'Success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {log.status === 'Failed' && <AlertCircle className="w-3 h-3" />}
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
