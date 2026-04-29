import React, { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import { FileText } from 'lucide-react';

const AdminApplications = () => {
  const { applications, updateApplicationStatus } = useContext(AdminContext);

  const statuses = [
    'Resume Shortlisted',
    'Selection Process 1',
    'Selection Process 2',
    'Selection Process 3',
    'Selected',
    'Rejected'
  ];

  const handleStatusChange = (id, newStatus) => {
    updateApplicationStatus(id, newStatus);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">Job Applications</h2>
          <p className="text-sm text-gray-500 mt-1">Track and manage candidate statuses</p>
        </div>
        <div className="bg-blue-500/10 p-4 rounded-2xl flex items-center gap-4">
          <FileText className="text-blue-600 w-8 h-8" />
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Applications</p>
            <p className="text-xl font-black text-gray-900">{applications.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="p-4 font-semibold">Applicant Name</th>
              <th className="p-4 font-semibold">Applied For (Job Title)</th>
              <th className="p-4 font-semibold">Current Status</th>
              <th className="p-4 font-semibold text-right">Update Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {applications.length > 0 ? applications.map((app) => (
              <tr key={app.id} className="hover:bg-blue-50/50 transition-colors border-b border-gray-50 last:border-0">
                <td className="p-4 font-bold text-gray-900">{app.applicantName}</td>
                <td className="p-4 text-gray-600 font-medium">{app.jobTitle}</td>
                <td className="p-4">
                  <span className={`px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm inline-block ${
                    app.status === 'Selected' ? 'bg-green-100 text-green-700 border border-green-200' :
                    app.status === 'Rejected' ? 'bg-red-100 text-red-700 border border-red-200' :
                    'bg-blue-100 text-blue-700 border border-blue-200'
                  }`}>
                    {app.status}
                  </span>
                </td>
                <td className="p-4 text-right flex justify-end">
                  <select 
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                    className="p-2 border rounded-lg text-sm bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="4" className="p-8 text-center text-gray-500">No applications found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminApplications;
