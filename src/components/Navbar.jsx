import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Search, GraduationCap } from 'lucide-react';

const pageTitles = {
  '/': 'Overview Dashboard',
  '/students': 'Student Directory',
  '/add': 'Add New Student',
  '/edit': 'Modify Student File',
  '/details': 'Student Profile Sheet'
};

const Navbar = ({ onMenuClick }) => {
  const location = useLocation();
  
  // Clean up path names for detail/edit nested routes
  let currentPath = location.pathname;
  if (currentPath.startsWith('/edit/')) {
    currentPath = '/edit';
  } else if (currentPath.startsWith('/student/')) {
    currentPath = '/details';
  }
  
  const title = pageTitles[currentPath] || 'Student Portal';

  return (
    <header className="sticky top-0 z-30 h-16 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 shrink-0 shadow-xs">
      {/* Left items */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-base font-bold text-slate-800 tracking-tight leading-none mb-0.5">{title}</h2>
          <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-medium">
            <span>EduManager Admin</span>
            <span>&bull;</span>
            <span className="capitalize">{location.pathname === '/' ? 'home' : location.pathname.substring(1).split('/')[0]}</span>
          </div>
        </div>
      </div>

      {/* Right items */}
      <div className="flex items-center gap-4">
        {/* Notifications Mock */}
        <button className="relative p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
        </button>

        {/* Profile Card */}
        <div className="flex items-center gap-3 pl-3 border-l border-slate-100">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-semibold text-slate-800">Sai Ganesh</p>
            <p className="text-[10px] font-medium text-slate-400">System Admin</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop"
            alt="Admin Profile"
            className="w-9 h-9 rounded-xl border border-slate-100 object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
