import React, { useState } from 'react';
import { useBranchAdmin } from '../../contexts/BranchAdminContext';
import { toast } from 'sonner';
import { Search, Filter, Plus, Edit, Trash2, Eye, Lock, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function EmployeeList({ onCreateEmployee, onEditEmployee }) {
  const { employees, deleteEmployee } = useBranchAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || emp.role === filterRole;
    const matchesStatus = filterStatus === 'all' || emp.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleDelete = (id, createdBy) => {
    if (createdBy !== 'currentAdmin') {
      toast.error('You can only delete employees you created');
      return;
    }
    deleteEmployee(id);
    toast.success('Employee deleted successfully');
    setShowDeleteConfirm(null);
  };

  const canEdit = (employee) => employee.createdBy === 'currentAdmin';

  const statusColors = {
    'Active': 'bg-green-50 text-green-700 border-green-200',
    'On Leave': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'Inactive': 'bg-gray-50 text-gray-700 border-gray-200'
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-bold text-black mb-2">Employee Management</h1>
          <p className="text-gray-600 text-sm">Manage your branch employees and their information</p>
        </div>
        <button
          onClick={onCreateEmployee}
          className="flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, ID, or email..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent"
            />
          </div>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent min-w-[180px]"
          >
            <option value="all">All Roles</option>
            <option value="Senior Technician">Senior Technician</option>
            <option value="Technician">Technician</option>
            <option value="Service Advisor">Service Advisor</option>
            <option value="Parts Manager">Parts Manager</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D] focus:border-transparent min-w-[160px]"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">EMPLOYEE ID</th>
                <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">NAME</th>
                <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">ROLE</th>
                <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">STATUS</th>
                <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">ATTENDANCE</th>
                <th className="text-left text-xs font-semibold text-gray-600 px-6 py-4">RATING</th>
                <th className="text-center text-xs font-semibold text-gray-600 px-6 py-4">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee, index) => (
                <tr key={employee.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-900">{employee.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-semibold text-black">{employee.name}</div>
                      <div className="text-xs text-gray-500">{employee.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700">{employee.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[employee.status]}`}>
                      {employee.status === 'Active' && <CheckCircle className="w-3 h-3" />}
                      {employee.status === 'On Leave' && <AlertCircle className="w-3 h-3" />}
                      {employee.status === 'Inactive' && <XCircle className="w-3 h-3" />}
                      {employee.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 w-20 bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            employee.attendance >= 95 ? 'bg-green-500' :
                            employee.attendance >= 90 ? 'bg-blue-500' :
                            'bg-yellow-500'
                          }`}
                          style={{ width: `${employee.attendance}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900 min-w-[40px]">{employee.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-semibold text-gray-900">{employee.rating}</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setSelectedEmployee(employee)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
                      </button>
                      {canEdit(employee) ? (
                        <>
                          <button
                            onClick={() => onEditEmployee(employee)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                            title="Edit Employee"
                          >
                            <Edit className="w-4 h-4 text-gray-600 group-hover:text-green-600" />
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(employee)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                            title="Delete Employee"
                          >
                            <Trash2 className="w-4 h-4 text-gray-600 group-hover:text-red-600" />
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 rounded-lg" title="Created by another admin">
                          <Lock className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-500">Restricted</span>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEmployees.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">
              <Search className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-gray-600 font-medium">No employees found</p>
            <p className="text-gray-500 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* View Details Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-black">{selectedEmployee.name}</h2>
                  <p className="text-sm text-gray-600 mt-1">{selectedEmployee.id}</p>
                </div>
                <button
                  onClick={() => setSelectedEmployee(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="text-xs text-gray-500 block mb-1">Email</span>
                  <span className="text-sm font-medium text-black">{selectedEmployee.email}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block mb-1">Phone</span>
                  <span className="text-sm font-medium text-black">{selectedEmployee.phone}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block mb-1">Role</span>
                  <span className="text-sm font-medium text-black">{selectedEmployee.role}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block mb-1">Status</span>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[selectedEmployee.status]}`}>
                    {selectedEmployee.status}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block mb-1">Join Date</span>
                  <span className="text-sm font-medium text-black">{new Date(selectedEmployee.joinDate).toLocaleDateString('en-IN')}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block mb-1">Attendance</span>
                  <span className="text-sm font-medium text-black">{selectedEmployee.attendance}%</span>
                </div>
              </div>

              <div>
                <span className="text-xs text-gray-500 block mb-2">Skills</span>
                <div className="flex flex-wrap gap-2">
                  {selectedEmployee.skills?.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-semibold border border-blue-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs text-gray-500 block mb-2">Documents</span>
                <div className="flex flex-wrap gap-2">
                  {selectedEmployee.documents?.map((doc, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-semibold border border-green-200">
                      ✓ {doc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
              <button
                onClick={() => setSelectedEmployee(null)}
                className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Close
              </button>
              {canEdit(selectedEmployee) && (
                <button
                  onClick={() => {
                    setSelectedEmployee(null);
                    onEditEmployee(selectedEmployee);
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-lg font-medium hover:bg-gray-900 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  Edit Employee
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h2 className="font-bold text-black">Delete Employee</h2>
                  <p className="text-sm text-gray-600 mt-1">This action cannot be undone</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm text-gray-700">
                Are you sure you want to delete <strong>{showDeleteConfirm.name}</strong>? 
                All associated data will be permanently removed.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm.id, showDeleteConfirm.createdBy)}
                className="flex items-center gap-2 px-5 py-2.5 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
