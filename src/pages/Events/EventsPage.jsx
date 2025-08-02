import { Calendar, Clock, User, Award } from 'lucide-react';

const EventsPage = () => {
  const events = [
    { 
      id: 1, 
      title: 'Tech Conference 2023', 
      date: '2023-12-15', 
      time: '09:00 - 17:00',
      points: 50,
      participants: 120,
      registered: false
    },
    { 
      id: 2, 
      title: 'Web Development Workshop', 
      date: '2023-12-20', 
      time: '13:00 - 16:00',
      points: 30,
      participants: 45,
      registered: true
    }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Available Events</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map(event => (
          <div key={event.id} className="bg-white rounded-lg shadow p-6 border border-slate-200">
            <h2 className="text-xl font-semibold mb-2">{event.title}</h2>
            
            <div className="flex items-center text-slate-600 mb-3">
              <Calendar className="mr-2" size={16} />
              <span className="mr-4">{event.date}</span>
              <Clock className="mr-2" size={16} />
              <span>{event.time}</span>
            </div>
            
            <div className="flex items-center mb-4">
              <div className="flex items-center mr-4">
                <User className="text-blue-500 mr-1" size={16} />
                <span>{event.participants} participants</span>
              </div>
              <div className="flex items-center">
                <Award className="text-yellow-500 mr-1" size={16} />
                <span>{event.points} points</span>
              </div>
            </div>
            
            <button 
              className={`w-full py-2 rounded-lg font-medium ${event.registered 
                ? 'bg-green-100 text-green-800' 
                : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
            >
              {event.registered ? 'Registered' : 'Register Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsPage;