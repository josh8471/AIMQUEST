import React, { useState } from 'react';
import { GoArrowRight } from "react-icons/go";
import { motion } from 'framer-motion';
import EventDetailsModal from './EventDetailsModal';
import { eventsData } from '../data/eventsData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 12 }
  }
};

const Events = () => {
  const [activeevents, setactiveevents] = useState(null);
  const leftEvents = eventsData.slice(0, 4);
  const rightEvents = eventsData.slice(4, 8);

  return (
    <>
      <section id='Events' className='min-h-screen w-full relative flex items-center justify-center py-20 overflow-hidden'>
         <div className='absolute inset-0 bg-[var(--bg-dark)]' />
         <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl bg-purple-900/10 blur-[120px] rounded-full pointer-events-none' />

        <div className='w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 px-6 z-10'>
          
          <motion.div 
            className='grid grid-cols-1 md:grid-cols-2 gap-6 w-full lg:w-1/3'
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {leftEvents.map((event) => (
              <motion.div
                key={event.id}
                variants={cardVariants}
                whileHover={{ scale: 1.05, rotateZ: -2 }}
                onClick={() => setactiveevents(event)}
                className="glass-panel p-6 rounded-2xl cursor-pointer group hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
              >
                 <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent blur-xl group-hover:bg-pink-500/20 transition-all duration-500" />
                <h3 className="text-white font-bold text-lg md:text-xl tracking-wide mb-2 group-hover:text-[var(--primary)] transition-colors">
                  {event.name}
                </h3>
                <div className="flex items-center gap-2 text-gray-400 text-sm group-hover:text-white transition-colors">
                  <span>View Details</span>
                  <GoArrowRight className='group-hover:translate-x-1 transition-transform' />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className='flex flex-col items-center justify-center py-10 lg:py-0'
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "backOut" }}
            viewport={{ once: true }}
          >
            <h2 className='text-6xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 font-bold tracking-widest text-center writing-mode-vertical lg:vertical-lr items-center flex'>
              EVENTS
            </h2>
          </motion.div>

          <motion.div 
            className='grid grid-cols-1 md:grid-cols-2 gap-6 w-full lg:w-1/3'
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {rightEvents.map((event) => (
              <motion.div
                key={event.id}
                variants={cardVariants}
                whileHover={{ scale: 1.05, rotateZ: 2 }}
                onClick={() => setactiveevents(event)}
                className="glass-panel p-6 rounded-2xl cursor-pointer group hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-white/10 to-transparent blur-xl group-hover:bg-blue-500/20 transition-all duration-500" />
                <h3 className="text-white font-bold text-lg md:text-xl tracking-wide mb-2 group-hover:text-[var(--secondary)] transition-colors">
                  {event.name}
                </h3>
                <div className="flex items-center gap-2 text-gray-400 text-sm group-hover:text-white transition-colors">
                  <span>View Details</span>
                  <GoArrowRight className='group-hover:translate-x-1 transition-transform' />
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>
      
      <EventDetailsModal
        event={activeevents}
        onClose={() => setactiveevents(null)}
      />
    </>
  )
}

export default Events;