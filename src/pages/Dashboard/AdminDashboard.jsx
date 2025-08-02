import { LayoutDashboard, Users, Calendar, Award, FileBadge } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    { title: "Total Events", value: 24, icon: Calendar, color: "text-blue-500" },
    { title: "Participants", value: 532, icon: Users, color: "text-green-500" },
    { title: "Points Given", value: 12.450, icon: Award, color: "text-yellow-500" },
    { title: "Certificates", value: 387, icon: FileBadge, color: "text-purple-500" }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">{stat.title}</p>
                <p className="text-2xl font-bold mt-1">{stat.value.toLocaleString()}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.color.replace('text', 'bg') + '20'}`}>
                <stat.icon className={`${stat.color} w-5 h-5`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-6 border border-slate-200">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Calendar className="text-blue-500 mr-3" />
            <span>Create New Event</span>
          </button>
          <button className="flex items-center p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Users className="text-green-500 mr-3" />
            <span>Manage Participants</span>
          </button>
          <button className="flex items-center p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <FileBadge className="text-purple-500 mr-3" />
            <span>Generate Certificates</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;