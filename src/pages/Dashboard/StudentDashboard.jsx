import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Award, Calendar, Clock, User, ArrowRight, Ticket } from 'lucide-react';
import EventCard from '../../components/Events/EventCard';
import { events } from '../../data/events';

const StudentDashboard = () => {
  const studentName = "John Doe";
  const totalPoints = 450;
  const registeredEvents = events.filter(event => event.registered).slice(0, 3);
  const upcomingEvent = events.find(event => event.upcoming && event.registered);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-[#0F172A] text-white py-6 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Student Dashboard</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-[#1D4ED8] px-4 py-2 rounded-full">
              <Award className="mr-2" size={18} />
              <span className="font-medium">{totalPoints} Points</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#F59E0B] flex items-center justify-center text-white font-bold">
              {studentName.charAt(0)}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-md p-6 mb-8 border border-slate-200"
        >
          <h2 className="text-2xl font-bold text-[#0F172A] mb-2">
            Welcome back, <span className="text-[#1D4ED8]">{studentName}</span>!
          </h2>
          <p className="text-slate-600 mb-6">
            Here's what's happening with your campus events and activities.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F0F9FF] p-4 rounded-lg border border-[#E0F2FE]">
              <div className="flex items-center">
                <div className="bg-[#1D4ED8] p-2 rounded-full mr-3">
                  <Calendar className="text-white" size={18} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Registered Events</p>
                  <p className="font-semibold text-lg">{registeredEvents.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-[#FEF2E6] p-4 rounded-lg border border-[#FEE9D1]">
              <div className="flex items-center">
                <div className="bg-[#F59E0B] p-2 rounded-full mr-3">
                  <Award className="text-white" size={18} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Points</p>
                  <p className="font-semibold text-lg">{totalPoints}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-[#F0FDF4] p-4 rounded-lg border border-[#DCFCE7]">
              <div className="flex items-center">
                <div className="bg-[#10B981] p-2 rounded-full mr-3">
                  <User className="text-white" size={18} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Attendance Rate</p>
                  <p className="font-semibold text-lg">92%</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Event with QR */}
          <div className="lg:col-span-2 space-y-6">
            {upcomingEvent && (
              <motion.div 
                whileHover={{ y: -2 }}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-[#0F172A] mb-1">Your Next Event</h3>
                      <h2 className="text-xl font-bold text-[#1D4ED8] mb-2">{upcomingEvent.title}</h2>
                    </div>
                    <span className="bg-[#F59E0B]/10 text-[#F59E0B] text-xs font-medium px-2.5 py-0.5 rounded">
                      Registered
                    </span>
                  </div>
                  
                  <div className="flex items-center text-slate-600 text-sm mt-4 space-x-4">
                    <div className="flex items-center">
                      <Calendar className="mr-1" size={16} />
                      <span>{upcomingEvent.date}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-1" size={16} />
                      <span>{upcomingEvent.time}</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex flex-col md:flex-row items-center justify-between">
                    <div className="mb-4 md:mb-0">
                      <h4 className="text-sm font-medium text-slate-500 mb-1">Event QR Code</h4>
                      <p className="text-xs text-slate-400">Present this at the event for check-in</p>
                    </div>
                    
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <QRCodeSVG 
                        value={`event-${upcomingEvent.id}-student-12345`} 
                        size={120}
                        level="H"
                        includeMargin={true}
                        bgColor="#FFFFFF"
                        fgColor="#0F172A"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex justify-between items-center">
                  <div className="flex items-center">
                    <Ticket className="text-[#1D4ED8] mr-2" size={18} />
                    <span className="text-sm font-medium">Registration ID: EVT-{upcomingEvent.id}-STU-12345</span>
                  </div>
                  <button className="text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] flex items-center">
                    Download QR <ArrowRight className="ml-1" size={16} />
                  </button>
                </div>
              </motion.div>
            )}
            
            {/* Recent Events */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200"
            >
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#0F172A] mb-6">Recent Events</h3>
                
                {registeredEvents.length > 0 ? (
                  <div className="space-y-4">
                    {registeredEvents.map((event, index) => (
                      <div key={index} className="flex items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                        <div className="bg-[#1D4ED8]/10 p-2 rounded-lg mr-4">
                          <Calendar className="text-[#1D4ED8]" size={18} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-[#0F172A]">{event.title}</h4>
                          <p className="text-sm text-slate-500">{event.date} • {event.time}</p>
                        </div>
                        <div className="text-right">
                          <span className="inline-block bg-[#10B981]/10 text-[#10B981] text-xs font-medium px-2 py-0.5 rounded">
                            Attended
                          </span>
                          <p className="text-sm font-medium text-[#F59E0B] mt-1">+{event.points} pts</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-slate-500">You haven't attended any events yet.</p>
                    <a 
                      href="/student/events" 
                      className="inline-block mt-4 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
                    >
                      Browse Events <ArrowRight className="inline ml-1" size={16} />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
          
          {/* Quick Actions */}
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 mb-6"
            >
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#0F172A] mb-4">Quick Actions</h3>
                
                <div className="space-y-3">
                  <a 
                    href="/student/events" 
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-slate-200"
                  >
                    <div className="flex items-center">
                      <div className="bg-[#1D4ED8]/10 p-2 rounded-full mr-3">
                        <Calendar className="text-[#1D4ED8]" size={18} />
                      </div>
                      <span className="font-medium">Browse Events</span>
                    </div>
                    <ArrowRight className="text-slate-400" size={18} />
                  </a>
                  
                  <a 
                    href="#" 
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-slate-200"
                  >
                    <div className="flex items-center">
                      <div className="bg-[#F59E0B]/10 p-2 rounded-full mr-3">
                        <Award className="text-[#F59E0B]" size={18} />
                      </div>
                      <span className="font-medium">View Points History</span>
                    </div>
                    <ArrowRight className="text-slate-400" size={18} />
                  </a>
                  
                  <a 
                    href="#" 
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-slate-200"
                  >
                    <div className="flex items-center">
                      <div className="bg-[#10B981]/10 p-2 rounded-full mr-3">
                        <User className="text-[#10B981]" size={18} />
                      </div>
                      <span className="font-medium">My Certificates</span>
                    </div>
                    <ArrowRight className="text-slate-400" size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
            
            {/* Points Breakdown */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200"
            >
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#0F172A] mb-4">Points Breakdown</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">Academic Events</span>
                      <span className="font-medium">240 pts</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-[#1D4ED8] h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">Workshops</span>
                      <span className="font-medium">120 pts</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-[#F59E0B] h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">Social Activities</span>
                      <span className="font-medium">90 pts</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-[#10B981] h-2 rounded-full" style={{ width: '22.5%' }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <div className="flex justify-between">
                    <span className="font-medium">Total Points</span>
                    <span className="font-bold text-[#1D4ED8]">{totalPoints} pts</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;