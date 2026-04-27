import React, { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import { ShieldAlert } from 'lucide-react';

const AdminReports = () => {
  const { reports, updateReportStatus } = useContext(AdminContext);

  const statuses = [
    'Case in Progress',
    'Under Investigation',
    'Case Solved'
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Crime Reports</h2>
          <p className="text-sm text-gray-500">Manage cyber crime submissions and case status</p>
        </div>
        <div className="bg-red-50 p-3 rounded-xl flex items-center gap-3">
          <ShieldAlert className="text-red-500 w-6 h-6" />
          <div>
            <p className="text-xs text-gray-500">Total Reports</p>
            <p className="font-bold text-gray-800">{reports.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-gray-50 text-gray-600 text-sm">
              <tr>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Complainant Name</th>
                <th className="p-4 font-semibold">Contact Info</th>
                <th className="p-4 font-semibold w-1/3">Complaint Details</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reports.length > 0 ? reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-gray-500 text-sm whitespace-nowrap">{report.date}</td>
                  <td className="p-4 font-medium text-gray-800">{report.name}</td>
                  <td className="p-4 text-sm text-gray-600">
                    <div>{report.email}</div>
                    <div>{report.phone}</div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    <p className="line-clamp-2" title={report.complaint}>{report.complaint}</p>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                      report.status === 'Case Solved' ? 'bg-green-100 text-green-700' :
                      report.status === 'Under Investigation' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="p-4 text-right flex justify-end">
                    <select 
                      value={report.status}
                      onChange={(e) => updateReportStatus(report.id, e.target.value)}
                      className="p-2 border rounded-lg text-sm bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">No crime reports submitted.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
