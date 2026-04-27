import React, { useContext, useState } from 'react';
import { AdminContext } from '../context/AdminContext';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const AdminJobs = () => {
  const { jobs, addJob, updateJob, deleteJob } = useContext(AdminContext);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', role: '', location: '', status: 'Open' });
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateJob(editingId, formData);
    } else {
      addJob(formData);
    }
    setShowForm(false);
    setFormData({ title: '', role: '', location: '', status: 'Open' });
    setEditingId(null);
  };

  const handleEdit = (job) => {
    setFormData(job);
    setEditingId(job.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      deleteJob(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Job Vacancies</h2>
          <p className="text-sm text-gray-500">Manage recruitment postings</p>
        </div>
        <button 
          onClick={() => { setShowForm(true); setEditingId(null); setFormData({ title: '', role: '', location: '', status: 'Open' }); }}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl hover:bg-primary-light transition-colors"
        >
          <Plus className="w-5 h-5" /> Add Job
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4">{editingId ? 'Edit Job' : 'Add New Job'}</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="Job Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="p-3 border rounded-xl" />
            <input required placeholder="Role" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="p-3 border rounded-xl" />
            <input required placeholder="Location" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="p-3 border rounded-xl" />
            <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="p-3 border rounded-xl">
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
            </select>
            <div className="md:col-span-2 flex gap-3 mt-2">
              <button type="submit" className="bg-primary text-white px-6 py-2 rounded-xl">Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-xl">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="p-4 font-semibold">Job Title</th>
              <th className="p-4 font-semibold">Role</th>
              <th className="p-4 font-semibold">Location</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {jobs.length > 0 ? jobs.map((job) => (
              <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 font-medium text-gray-800">{job.title}</td>
                <td className="p-4 text-gray-600">{job.role}</td>
                <td className="p-4 text-gray-600">{job.location}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    job.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {job.status}
                  </span>
                </td>
                <td className="p-4 flex justify-end gap-2">
                  <button onClick={() => handleEdit(job)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(job.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-500">No jobs available. Add one above.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminJobs;
