import { motion } from 'framer-motion';
import { Calendar, Clock, User, Award } from 'lucide-react';

const EventCard = ({ event, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-[#0F172A]">{event.title}</h3>
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            event.required 
              ? 'bg-red-100 text-red-800' 
              : 'bg-green-100 text-green-800'
          }`}>
            {event.required ? 'Required' : 'Optional'}
          </span>
        </div>

        <div className="flex items-center text-slate-600 text-sm mb-4">
          <Calendar className="mr-1" size={16} />
          <span className="mr-3">{event.date}</span>
          <Clock className="mr-1" size={16} />
          <span>{event.time}</span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <User className="text-slate-400 mr-1" size={16} />
            <span className="text-sm text-slate-600">{event.organizer}</span>
          </div>
          <div className="flex items-center bg-[#F59E0B]/10 px-3 py-1 rounded-full">
            <Award className="text-[#F59E0B] mr-1" size={16} />
            <span className="text-sm font-medium text-[#F59E0B]">+{event.points} pts</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;