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
          <div key={idx} className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 border border-white transition-all duration-300 flex items-center gap-4 group">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">{stat.title}</p>
              <h3 className="text-3xl font-black text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
          <h3 className="text-xl font-extrabold text-gray-900 mb-6 flex items-center justify-between">Recent Applications <span className="text-sm font-medium text-blue-600 cursor-pointer hover:underline">View All</span></h3>
          {applications.length > 0 ? (
            <div className="space-y-4">
              {applications.slice(-5).reverse().map((app) => (
                <div key={app.id} className="flex justify-between items-center p-4 bg-gray-50/50 hover:bg-blue-50/50 rounded-xl transition-colors border border-gray-100/50 hover:border-blue-100 cursor-pointer group">
                  <div>
                    <p className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{app.applicantName}</p>
                    <p className="text-sm text-gray-500">{app.jobTitle}</p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 shadow-sm">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm italic">No applications yet.</p>
          )}
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
          <h3 className="text-xl font-extrabold text-gray-900 mb-6 flex items-center justify-between">Recent Crime Reports <span className="text-sm font-medium text-blue-600 cursor-pointer hover:underline">View All</span></h3>
          {reports.length > 0 ? (
            <div className="space-y-4">
              {reports.slice(-5).reverse().map((rep) => (
                <div key={rep.id} className="flex justify-between items-center p-4 bg-gray-50/50 hover:bg-red-50/50 rounded-xl transition-colors border border-gray-100/50 hover:border-red-100 cursor-pointer group">
                  <div>
                    <p className="font-bold text-gray-900 group-hover:text-red-700 transition-colors">{rep.name}</p>
                    <p className="text-sm text-gray-500 line-clamp-1">{rep.complaint}</p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm ${
                    rep.status === 'Case Solved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {rep.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm italic">No reports yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
