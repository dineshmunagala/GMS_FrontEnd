import React from 'react';
import { useMechanic } from '../../contexts/MechanicContext';
import { toast } from 'sonner';
import { CheckCircle, Send, AlertCircle } from 'lucide-react';

export default function QCSubmission() {
  const { jobs, submitForQC } = useMechanic();

  const handleSubmit = (jobId) => {
    submitForQC(jobId);
    toast.success('Job submitted for Quality Control inspection');
  };

  const completedJobs = jobs.filter(j => j.status === 'Completed' && j.qcStatus === 'Pending');
  const qcSubmittedJobs = jobs.filter(j => j.qcStatus === 'Submitted');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">QC Submission</h1>
        <p className="text-gray-600 text-sm">Submit completed jobs for quality control inspection</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">Ready for QC</span>
          <div className="text-3xl font-bold text-black mt-2">{completedJobs.length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">QC Pending</span>
          <div className="text-3xl font-bold text-black mt-2">{qcSubmittedJobs.length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">First Pass Rate</span>
          <div className="text-3xl font-bold text-black mt-2">88%</div>
        </div>
      </div>

      {/* QC Checklist & Jobs */}
      <div className="grid grid-cols-2 gap-6">
        {/* Self-Inspection Checklist */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">Self-Inspection Checklist</h2>
          <div className="space-y-3">
            {[
              'All service requirements completed',
              'No loose parts or tools',
              'Cleaned work area',
              'Tested all systems',
              'Documented all work',
              'Returned unused parts'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-[#C5FF4D] focus:ring-[#C5FF4D]" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Jobs */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">Ready for QC Submission</h2>
          <div className="space-y-3">
            {completedJobs.map(job => (
              <div key={job.id} className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-semibold text-black">{job.id}</div>
                    <div className="text-sm text-gray-600">{job.vehicleDetails.make} {job.vehicleDetails.model}</div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <button
                  onClick={() => handleSubmit(job.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Submit for QC
                </button>
              </div>
            ))}
            {completedJobs.length === 0 && (
              <div className="text-center py-8 text-gray-500 text-sm">
                No jobs ready for QC submission
              </div>
            )}
          </div>
        </div>
      </div>

      {/* QC Pending Jobs */}
      {qcSubmittedJobs.length > 0 && (
        <div className="mt-6 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">QC Pending Jobs</h2>
          <div className="space-y-3">
            {qcSubmittedJobs.map(job => (
              <div key={job.id} className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center justify-between">
                <div>
                  <div className="font-semibold text-black">{job.id}</div>
                  <div className="text-sm text-gray-600">{job.vehicleDetails.make} {job.vehicleDetails.model}</div>
                </div>
                <div className="flex items-center gap-2 text-sm text-yellow-700">
                  <AlertCircle className="w-4 h-4" />
                  Awaiting QC Review
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
