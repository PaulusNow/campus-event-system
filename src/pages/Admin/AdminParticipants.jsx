import { Users, Search, ChevronDown } from 'lucide-react';

const AdminParticipants = () => {
  const participants = [
    { id: 1, name: 'John Doe', nim: '12345', faculty: 'Computer Science', registeredEvents: 5 },
    { id: 2, name: 'Jane Smith', nim: '54321', faculty: 'Engineering', registeredEvents: 3 }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Participants</h1>
      
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex items-center bg-slate-100 rounded-lg p-2">
          <Search className="text-slate-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search participants..." 
            className="bg-transparent w-full outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">NIM</th>
              <th className="px-6 py-3 text-left">Faculty</th>
              <th className="px-6 py-3 text-left">Events</th>
              <th className="px-6 py-3 text-right">
                <ChevronDown className="inline" size={18} />
              </th>
            </tr>
          </thead>
          <tbody>
            {participants.map(participant => (
              <tr key={participant.id} className="border-b hover:bg-slate-50">
                <td className="px-6 py-4">{participant.name}</td>
                <td className="px-6 py-4">{participant.nim}</td>
                <td className="px-6 py-4">{participant.faculty}</td>
                <td className="px-6 py-4">{participant.registeredEvents}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-blue-500 hover:text-blue-700">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminParticipants;