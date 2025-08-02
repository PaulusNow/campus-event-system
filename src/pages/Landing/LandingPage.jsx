import { motion } from 'framer-motion';
import { ChevronRight, Calendar, Clock, Award, User, LogIn } from 'lucide-react';
import EventCard from '../../components/Events/EventCard';
import { events } from '../../data/events';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-[#0F172A] text-white py-20 w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
            >
              Campus Event Management <span className="text-[#F59E0B]">Premium</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl mb-8 text-slate-300"
            >
              Manage, attend, and track all campus events in one place. Earn points and build your academic profile.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a 
                href="/login" 
                className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white px-6 py-3 rounded-lg font-medium flex items-center justify-center transition-all"
              >
                Login as Student <LogIn className="ml-2" size={20} />
              </a>
              <a 
                href="/login" 
                className="bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] px-6 py-3 rounded-lg font-medium flex items-center justify-center transition-all"
              >
                Admin Portal <ChevronRight className="ml-2" size={20} />
              </a>
            </motion.div>
          </div>
          <div className="md:w-1/2 w-full">
            <motion.div className="relative w-full max-w-md mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1562788869-4ed32648eb72?ixlib=rb-4.0.3&auto=format&fit=crop&w=764&q=80" 
                alt="Campus Event" 
                className="rounded-xl shadow-2xl border-4 border-[#1D4ED8] w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg border border-slate-200 w-max">
                <div className="flex items-center">
                  <div className="bg-[#1D4ED8] p-2 rounded-full mr-3">
                    <Calendar className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Next Event</p>
                    <p className="font-semibold text-gray-900">Tech Conference 2023</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16 bg-white w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-[#0F172A] mb-4"
            >
              Upcoming Campus Events
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-slate-600 max-w-2xl mx-auto"
            >
              Discover and register for exciting events happening across campus. Expand your network and gain valuable experience.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {events.slice(0, 6).map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <a 
              href="/login" 
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-all"
            >
              View All Events <ChevronRight className="ml-2" size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Why Choose Our Platform</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              A seamless experience for managing and attending campus events with premium features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-md border border-slate-200"
            >
              <div className="bg-[#1D4ED8]/10 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Award className="text-[#1D4ED8]" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#0F172A]">Point System</h3>
              <p className="text-slate-600">
                Earn academic points for attending events and build your profile for future opportunities.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-md border border-slate-200"
            >
              <div className="bg-[#F59E0B]/10 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <User className="text-[#F59E0B]" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#0F172A]">Networking</h3>
              <p className="text-slate-600">
                Connect with peers, faculty, and industry professionals through diverse campus events.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-md border border-slate-200"
            >
              <div className="bg-[#10B981]/10 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Clock className="text-[#10B981]" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#0F172A]">Time Management</h3>
              <p className="text-slate-600">
                Easily track your event schedule and commitments in one centralized platform.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;