import React, { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import { Briefcase, FileText, ShieldAlert, CheckCircle } from 'lucide-react';

const AdminDashboard = () => {
  const { jobs, applications, reports } = useContext(AdminContext);

  const activeJobs = jobs.filter(j => j.status === 'Open').length;
  const pendingApps = applications.filter(a => a.status !== 'Selected' && a.status !== 'Rejected').length;
  const activeReports = reports.filter(r => r.status !== 'Case Solved').length;

  const stats = [
    { title: 'Total Jobs', value: jobs.length, icon: <Briefcase className="w-6 h-6 text-blue-500" />, bg: 'bg-blue-50' },
    { title: 'Active Jobs', value: activeJobs, icon: <CheckCircle className="w-6 h-6 text-green-500" />, bg: 'bg-green-50' },
    { title: 'Pending Applications', value: pendingApps, icon: <FileText className="w-6 h-6 text-yellow-500" />, bg: 'bg-yellow-50' },
    { title: 'Active Crime Reports', value: activeReports, icon: <ShieldAlert className="w-6 h-6 text-red-500" />, bg: 'bg-red-50' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
              <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Applications</h3>
          {applications.length > 0 ? (
            <div className="space-y-4">
              {applications.slice(-5).reverse().map((app) => (
                <div key={app.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-semibold text-gray-800">{app.applicantName}</p>
                    <p className="text-sm text-gray-500">{app.jobTitle}</p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No applications yet.</p>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Crime Reports</h3>
          {reports.length > 0 ? (
            <div className="space-y-4">
              {reports.slice(-5).reverse().map((rep) => (
                <div key={rep.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-semibold text-gray-800">{rep.name}</p>
                    <p className="text-sm text-gray-500 line-clamp-1">{rep.complaint}</p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    rep.status === 'Case Solved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {rep.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No reports yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
