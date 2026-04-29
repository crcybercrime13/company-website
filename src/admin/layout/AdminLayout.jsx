import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, FileText, ShieldAlert, LogOut } from 'lucide-react';

const AdminLayout = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Jobs', path: '/admin/jobs', icon: <Briefcase className="w-5 h-5" /> },
    { name: 'Applications', path: '/admin/applications', icon: <FileText className="w-5 h-5" /> },
    { name: 'Crime Reports', path: '/admin/reports', icon: <ShieldAlert className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-[#0F172A] shadow-2xl flex flex-col z-20 relative">
        <div className="p-6 flex items-center gap-4 border-b border-white/10">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center p-2 border border-white/10">
            
<img 
  src="https://res.cloudinary.com/dstfxfxje/image/upload/v1766490115/office_logo-Photoroom_tzjoei.png" 
  alt="CRCCF Logo" 
  className="h-full w-auto object-contain drop-shadow-md"
/>

          </div>
          <div>
            <h2 className="font-extrabold text-white text-lg tracking-wide">Admin Panel</h2>
            <p className="text-xs text-blue-400 font-bold uppercase tracking-widest mt-1">CRCCF System</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-8 space-y-3 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] border border-blue-500' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                {item.icon}
                <span className="font-bold text-sm tracking-wide">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/10">
          <Link to="/" className="flex items-center gap-4 px-5 py-3.5 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors border border-transparent hover:border-red-500/20 font-bold tracking-wide">
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Exit Admin</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-between px-10 z-10 border-b border-white">
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            {menuItems.find(item => item.path === location.pathname)?.name || 'Admin Panel'}
          </h1>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm cursor-pointer hover:bg-blue-100 transition-colors">
              <span className="text-sm font-bold text-blue-600">DP</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-10 bg-slate-50/50">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
