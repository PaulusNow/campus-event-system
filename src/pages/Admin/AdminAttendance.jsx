import { ClipboardList, CheckCircle, XCircle } from 'lucide-react';

const AdminAttendance = () => {
  const attendance = [
    { id: 1, name: 'Tech Conference', date: '2023-11-15', present: 85, absent: 15 },
    { id: 2, name: 'Workshop UI/UX', date: '2023-11-10', present: 92, absent: 8 }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Event Attendance</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {attendance.map(event => (
          <div key={event.id} className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-2">{event.name}</h2>
            <p className="text-slate-500 mb-4">{event.date}</p>
            
            <div className="flex items-center mb-2">
              <CheckCircle className="text-green-500 mr-2" />
              <span>Present: {event.present} participants</span>
            </div>
            
            <div className="flex items-center">
              <XCircle className="text-red-500 mr-2" />
              <span>Absent: {event.absent} participants</span>
            </div>
            
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center">
              <ClipboardList className="mr-2" />
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminAttendance;