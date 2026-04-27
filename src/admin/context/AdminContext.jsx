import React, { createContext, useState, useEffect } from 'react';

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem('admin_jobs');
    return saved ? JSON.parse(saved) : [];
  });

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('admin_applications');
    return saved ? JSON.parse(saved) : [];
  });

  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('admin_reports');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('admin_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('admin_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('admin_reports', JSON.stringify(reports));
  }, [reports]);

  // Jobs Actions
  const addJob = (job) => setJobs([...jobs, { ...job, id: Date.now() }]);
  const updateJob = (id, updatedJob) => setJobs(jobs.map(j => j.id === id ? { ...j, ...updatedJob } : j));
  const deleteJob = (id) => setJobs(jobs.filter(j => j.id !== id));

  // Applications Actions
  const addApplication = (app) => setApplications([...applications, { ...app, id: Date.now(), status: 'Resume Shortlisted' }]);
  const updateApplicationStatus = (id, status) => setApplications(applications.map(a => a.id === id ? { ...a, status } : a));

  // Reports Actions
  const addReport = (report) => setReports([...reports, { ...report, id: Date.now(), status: 'Case in Progress', date: new Date().toLocaleDateString() }]);
  const updateReportStatus = (id, status) => setReports(reports.map(r => r.id === id ? { ...r, status } : r));

  return (
    <AdminContext.Provider value={{
      jobs, addJob, updateJob, deleteJob,
      applications, addApplication, updateApplicationStatus,
      reports, addReport, updateReportStatus
    }}>
      {children}
    </AdminContext.Provider>
  );
};
