import React, { useState } from 'react';
import { useMechanic } from '../../contexts/MechanicContext';
import { toast } from 'sonner';
import { Play, Pause, Check, Activity } from 'lucide-react';

export default function JobExecution() {
  const { jobs, startJob, updateProgress, completeJob } = useMechanic();
  const [selectedJob, setSelectedJob] = useState(null);
  const [progressNote, setProgressNote] = useState('');
  const [completionNote, setCompletionNote] = useState('');

  const handleStartJob = (jobId) => {
    startJob(jobId);
    toast.success('Job started! Timer is running.');
  };

  const handleUpdateProgress = (jobId, newProgress) => {
    updateProgress(jobId, newProgress, progressNote);
    toast.success(`Progress updated to ${newProgress}%`);
    setProgressNote('');
  };

  const handleCompleteJob = (jobId) => {
    if (!completionNote) {
      toast.error('Please add completion notes');
      return;
    }
    completeJob(jobId, completionNote);
    toast.success('Job marked as completed! Ready for QC submission.');
    setCompletionNote('');
    setSelectedJob(null);
  };

  const activeJobs = jobs.filter(j => j.status === 'Assigned' || j.status === 'In-Progress');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">Job Execution</h1>
        <p className="text-gray-600 text-sm">Execute assigned jobs and track progress</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">Assigned Jobs</span>
          <div className="text-3xl font-bold text-black mt-2">{jobs.filter(j => j.status === 'Assigned').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">In Progress</span>
          <div className="text-3xl font-bold text-black mt-2">{jobs.filter(j => j.status === 'In-Progress').length}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-600">Completed Today</span>
          <div className="text-3xl font-bold text-black mt-2">{jobs.filter(j => j.status === 'Completed').length}</div>
        </div>
      </div>

      {/* Active Jobs List */}
      <div className="space-y-4">
        {activeJobs.map((job) => (
          <div key={job.id} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-bold text-black">{job.id}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    job.status === 'Assigned' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'
                  }`}>
                    {job.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600">{job.vehicleDetails.make} {job.vehicleDetails.model} • {job.vehicleDetails.regNo}</div>
              </div>
              {job.status === 'Assigned' && (
                <button
                  onClick={() => handleStartJob(job.id)}
                  className="flex items-center gap-2 px-6 py-3 bg-[#C5FF4D] text-black rounded-lg font-semibold hover:bg-[#b8f040] transition-colors"
                >
                  <Play className="w-5 h-5" />
                  Start Job
                </button>
              )}
            </div>

            {job.status === 'In-Progress' && (
              <>
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Progress</span>
                    <span className="text-sm font-bold text-black">{job.progress}%</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${job.progress}%` }} />
                  </div>
                </div>

                {/* Service Checklist */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Service Checklist</h4>
                  <div className="space-y-2">
                    {job.serviceRequirements.map((service, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-[#C5FF4D] focus:ring-[#C5FF4D]" />
                        <span className="text-sm text-gray-700 flex-1">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress Milestones */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Update Progress</h4>
                  <div className="grid grid-cols-4 gap-3">
                    {[25, 50, 75, 90].map(milestone => (
                      <button
                        key={milestone}
                        onClick={() => handleUpdateProgress(job.id, milestone)}
                        disabled={job.progress >= milestone}
                        className={`py-3 px-4 rounded-lg font-semibold transition-colors ${
                          job.progress >= milestone
                            ? 'bg-green-100 text-green-700 cursor-not-allowed'
                            : 'bg-gray-100 text-gray-700 hover:bg-[#C5FF4D] hover:text-black'
                        }`}
                      >
                        {milestone}%
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add Progress Note */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Add Progress Note</label>
                  <textarea
                    value={progressNote}
                    onChange={(e) => setProgressNote(e.target.value)}
                    placeholder="Enter progress update..."
                    rows="2"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
                  />
                </div>

                {/* Complete Job Section */}
                {job.progress >= 90 && (
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h4 className="text-sm font-semibold text-yellow-900 mb-3">Complete Job</h4>
                    <textarea
                      value={completionNote}
                      onChange={(e) => setCompletionNote(e.target.value)}
                      placeholder="Enter final completion notes..."
                      rows="3"
                      className="w-full px-4 py-3 bg-white border border-yellow-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 mb-3"
                    />
                    <button
                      onClick={() => handleCompleteJob(job.id)}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
                    >
                      <Check className="w-5 h-5" />
                      Mark as Completed
                    </button>
                  </div>
                )}

                {/* Time Tracking */}
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-gray-600">Started: {job.startedAt}</span>
                  <span className="text-gray-600">Est. Time: {job.estimatedTime}</span>
                  {job.actualTime && <span className="text-green-600 font-semibold">Actual: {job.actualTime}</span>}
                </div>
              </>
            )}

            {/* Recent Notes */}
            {job.notes.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Recent Updates</h4>
                <div className="space-y-2">
                  {job.notes.slice(-3).reverse().map((note, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <Activity className="w-4 h-4 text-blue-600 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-sm text-gray-700">{note.text}</div>
                        <div className="text-xs text-gray-500 mt-1">{note.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {activeJobs.length === 0 && (
          <div className="bg-white rounded-xl p-12 border border-gray-100 shadow-sm text-center">
            <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="font-semibold text-black mb-2">No Active Jobs</h3>
            <p className="text-sm text-gray-600">All assigned jobs are completed or pending assignment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
