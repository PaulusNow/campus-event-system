import { useState } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  ClipboardList, 
  Award, 
  FileBadge,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Events', icon: Calendar, path: '/admin/events' },
    { name: 'Participants', icon: Users, path: '/admin/participants' },
    { name: 'Attendance', icon: ClipboardList, path: '/admin/attendance' },
    { name: 'Points', icon: Award, path: '/admin/points' },
    { name: 'Certificates', icon: FileBadge, path: '/admin/certificates' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className={`bg-[#0F172A] text-white transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-4 flex items-center justify-between border-b border-slate-700">
          {sidebarOpen ? (
            <h1 className="text-xl font-bold">Campus Events</h1>
          ) : (
            <div className="w-8 h-8 bg-[#1D4ED8] rounded-full flex items-center justify-center">
              <Calendar size={18} />
            </div>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-300 hover:text-white"
          >
            {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
        
        <nav className="p-2 mt-4">
          <ul className="space-y-1">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  className={`flex items-center p-3 rounded-lg transition-colors ${
                    location.pathname === item.path 
                      ? 'bg-[#1D4ED8] text-white' 
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <item.icon className={`${sidebarOpen ? 'mr-3' : 'mx-auto'}`} size={20} />
                  {sidebarOpen && <span>{item.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
          <div className="flex items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer">
            <Settings className={`${sidebarOpen ? 'mr-3' : 'mx-auto'}`} size={20} />
            {sidebarOpen && <span>Settings</span>}
          </div>
          <div className="flex items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer">
            <LogOut className={`${sidebarOpen ? 'mr-3' : 'mx-auto'}`} size={20} />
            {sidebarOpen && <span>Logout</span>}
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;