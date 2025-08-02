import { FileBadge, Download } from 'lucide-react';

const AdminCertificates = () => {
  const certificates = [
    { id: 1, event: 'Tech Conference', student: 'John Doe', date: '2023-11-15' },
    { id: 2, event: 'Workshop UI/UX', student: 'Jane Smith', date: '2023-11-10' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Certificates</h1>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left">Event</th>
              <th className="px-6 py-3 text-left">Student</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {certificates.map(cert => (
              <tr key={cert.id} className="border-b hover:bg-slate-50">
                <td className="px-6 py-4">{cert.event}</td>
                <td className="px-6 py-4">{cert.student}</td>
                <td className="px-6 py-4">{cert.date}</td>
                <td className="px-6 py-4">
                  <button className="text-blue-500 hover:text-blue-700 flex items-center">
                    <Download className="mr-1" size={16} />
                    Download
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

export default AdminCertificates;