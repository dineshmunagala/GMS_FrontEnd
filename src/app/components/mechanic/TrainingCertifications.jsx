import React from 'react';
import { useMechanic } from '../../contexts/MechanicContext';
import { GraduationCap, Award, Calendar, FileText, CheckCircle, Clock } from 'lucide-react';

export default function TrainingCertifications() {
  const { trainings, certifications } = useMechanic();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">Training & Certifications</h1>
        <p className="text-gray-600 text-sm">View your training programs and certifications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600">Active Trainings</span>
          </div>
          <div className="text-3xl font-bold text-black">{trainings.filter(t => t.status === 'In Progress').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-sm text-gray-600">Completed</span>
          </div>
          <div className="text-3xl font-bold text-black">{trainings.filter(t => t.status === 'Completed').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-5 h-5 text-purple-500" />
            <span className="text-sm text-gray-600">Certifications</span>
          </div>
          <div className="text-3xl font-bold text-black">{certifications.length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-orange-500" />
            <span className="text-sm text-gray-600">Expiring Soon</span>
          </div>
          <div className="text-3xl font-bold text-black">{certifications.filter(c => c.status === 'Expiring Soon').length}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Training Programs */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">Assigned Training Programs</h2>
          <div className="space-y-4">
            {trainings.map((training) => (
              <div key={training.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-black mb-1">{training.title}</h3>
                    <div className="text-xs text-gray-600">{training.id}</div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    training.status === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                  }`}>
                    {training.status}
                  </span>
                </div>

                {training.status === 'In Progress' && (
                  <>
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-600">Progress</span>
                        <span className="text-xs font-semibold text-black">{training.progress}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${training.progress}%` }} />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Calendar className="w-4 h-4" />
                      Due: {training.dueDate}
                    </div>
                  </>
                )}

                {training.status === 'Completed' && (
                  <div className="flex items-center gap-2 text-xs text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    Completed on {training.completedDate}
                    {training.certificate && ` • ${training.certificate}`}
                  </div>
                )}

                {training.materials && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="text-xs font-semibold text-gray-700 mb-2">Learning Materials:</div>
                    <div className="flex flex-wrap gap-2">
                      {training.materials.map((material, idx) => (
                        <span key={idx} className="inline-flex items-center gap-1 px-2 py-1 bg-white border border-gray-300 rounded text-xs text-gray-700">
                          <FileText className="w-3 h-3" />
                          {material}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">My Certifications</h2>
          <div className="space-y-4">
            {certifications.map((cert) => (
              <div key={cert.id} className={`p-4 rounded-lg border-2 ${
                cert.status === 'Active' ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'
              }`}>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-black mb-1">{cert.name}</h3>
                    <div className="text-xs text-gray-600">{cert.id}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="p-2 bg-white rounded">
                    <div className="text-xs text-gray-600 mb-1">Issued Date</div>
                    <div className="text-sm font-semibold text-black">{cert.issuedDate}</div>
                  </div>
                  <div className="p-2 bg-white rounded">
                    <div className="text-xs text-gray-600 mb-1">Expiry Date</div>
                    <div className="text-sm font-semibold text-black">{cert.expiryDate}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    cert.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {cert.status}
                  </span>
                  {cert.status === 'Expiring Soon' && (
                    <button className="text-xs text-orange-600 hover:text-orange-700 font-medium">
                      Renew Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
