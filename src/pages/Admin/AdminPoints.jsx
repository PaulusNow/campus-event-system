import { Award, Activity } from 'lucide-react';

const AdminPoints = () => {
  const pointsData = [
    { id: 1, name: 'John Doe', nim: '12345', points: 450 },
    { id: 2, name: 'Jane Smith', nim: '54321', points: 320 }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Points Management</h1>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left">Student</th>
              <th className="px-6 py-3 text-left">NIM</th>
              <th className="px-6 py-3 text-left">Points</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pointsData.map(student => (
              <tr key={student.id} className="border-b hover:bg-slate-50">
                <td className="px-6 py-4 flex items-center">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <Award className="text-blue-500" size={18} />
                  </div>
                  {student.name}
                </td>
                <td className="px-6 py-4">{student.nim}</td>
                <td className="px-6 py-4 font-semibold">{student.points} pts</td>
                <td className="px-6 py-4">
                  <button className="text-blue-500 hover:text-blue-700 flex items-center">
                    <Activity className="mr-1" size={16} />
                    View History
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

export default AdminPoints;