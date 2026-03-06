import React, { useState } from 'react';
import { useMechanic } from '../../contexts/MechanicContext';
import { toast } from 'sonner';
import { MessageSquare, Upload, Send } from 'lucide-react';

export default function ProgressUpdates() {
  const { jobs, addNote } = useMechanic();
  const [selectedJob, setSelectedJob] = useState('');
  const [noteText, setNoteText] = useState('');
  const [photoCount, setPhotoCount] = useState(0);

  const handleAddNote = () => {
    if (!selectedJob || !noteText) {
      toast.error('Please select job and enter note');
      return;
    }
    addNote(selectedJob, noteText, photoCount);
    toast.success('Progress update added successfully');
    setNoteText('');
    setPhotoCount(0);
  };

  const activeJobs = jobs.filter(j => j.status === 'In-Progress');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-bold text-black mb-2">Progress Updates</h1>
        <p className="text-gray-600 text-sm">Add notes and photos to track job progress</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Add Update Form */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">Add Progress Update</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">SELECT JOB</label>
              <select
                value={selectedJob}
                onChange={(e) => setSelectedJob(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
              >
                <option value="">Choose active job</option>
                {activeJobs.map(job => (
                  <option key={job.id} value={job.id}>{job.id} - {job.vehicleDetails.regNo}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">PROGRESS NOTE</label>
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Describe what you've completed..."
                rows="4"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C5FF4D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">UPLOAD PHOTOS</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#C5FF4D] transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Click to upload work photos</p>
                <input
                  type="number"
                  value={photoCount}
                  onChange={(e) => setPhotoCount(parseInt(e.target.value) || 0)}
                  placeholder="Photo count"
                  className="w-24 mt-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded text-sm text-center"
                />
              </div>
            </div>
            <button
              onClick={handleAddNote}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
            >
              <Send className="w-5 h-5" />
              Add Update
            </button>
          </div>
        </div>

        {/* Recent Updates */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-black mb-4">Recent Updates</h2>
          <div className="space-y-4">
            {jobs.filter(j => j.notes.length > 0).slice(0, 3).map(job => (
              <div key={job.id} className="space-y-2">
                <div className="font-semibold text-sm text-black">{job.id}</div>
                {job.notes.slice(-2).reverse().map((note, idx) => (
                  <div key={idx} className="p-3 bg-blue-50 rounded-lg">
                    <div className="text-sm text-gray-700 mb-1">{note.text}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">{note.time}</span>
                      {note.photos > 0 && <span className="text-blue-600">{note.photos} photos</span>}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
