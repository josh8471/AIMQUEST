import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { teamData } from '../data/teamData';
import { FaEnvelope, FaPhone } from 'react-icons/fa';
import { BiSolidDownArrow } from "react-icons/bi";

const fadeAnimation = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const cardAnimation = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

const Team = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleEventClick = (event) => {
    setSelectedEvent(selectedEvent?.id === event.id ? null : event);
  };

  return (
    <section id="Team" className="min-h-screen w-full bg-[var(--bg-dark)] py-20 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-pink-900/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-blue-900/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        <motion.div
          className="text-center mb-16"
          variants={fadeAnimation}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6 tracking-wider">
            OUR TEAM
          </h2>
          <p className="text-gray-400 text-lg tracking-widest uppercase mb-4">
            The minds behind the magic
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-6">
          {teamData.map((event) => (
            <motion.div
              key={event.id}
              className="w-full"
              variants={fadeAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              <button
                onClick={() => handleEventClick(event)}
                className={`w-full group relative overflow-hidden rounded-2xl transition-all duration-300 ${selectedEvent?.id === event.id ? 'mb-6' : 'mb-4'}`}
              >
                <div
                  className={`glass-panel p-6 border-l-4 transition-all duration-300 ${selectedEvent?.id === event.id ? 'border-l-[var(--primary)] bg-white/10' : 'border-l-transparent hover:border-l-[var(--secondary)] hover:bg-white/5'}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col items-start gap-1">
                      <h3 className={`text-2xl md:text-3xl font-bold transition-colors tracking-wider ${selectedEvent?.id === event.id ? 'text-[var(--primary)]' : 'text-white group-hover:text-[var(--secondary)]'}`}>
                        {event.eventName}
                      </h3>
                      <p className="text-gray-400 text-sm tracking-wide">
                        {event.members.length} Members
                      </p>
                    </div>
                    <motion.div
                      animate={{ rotate: selectedEvent?.id === event.id ? 180 : 0, color: selectedEvent?.id === event.id ? '#FF0055' : '#ffffff' }}
                      transition={{ duration: 0.3 }}
                      className="text-2xl p-2 rounded-full bg-white/5"
                    >
                       <BiSolidDownArrow />
                    </motion.div>
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {selectedEvent?.id === event.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2 pb-8">
                      {event.members.map((member, memberIndex) => (
                        <motion.div
                          key={member.id}
                          custom={memberIndex}
                          variants={cardAnimation}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          className="group relative"
                        >
                          <div className="glass-panel rounded-xl p-6 flex flex-col items-center text-center hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-[var(--primary)]/30 hover:shadow-[0_0_20px_rgba(255,0,85,0.15)] relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/10 group-hover:border-[var(--primary)] transition-colors duration-300 rounded-tr-xl" />
                             
                            <div className="relative mb-4 w-28 h-28">
                              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] rounded-full blur opacity-0 group-hover:opacity-70 transition-opacity duration-300" />
                              <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/20 group-hover:border-white transition-all duration-300 relative z-10 bg-gray-900">
                                <img
                                  src={member.image}
                                  alt={member.name}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                              </div>
                            </div>

                            <span className="text-[var(--secondary)] text-xs font-bold tracking-widest uppercase mb-2 border border-[var(--secondary)]/30 px-3 py-1 rounded-full bg-[var(--secondary)]/10">
                                {member.role}
                            </span>

                            <h4 className="text-white font-bold text-lg mb-4 line-clamp-1">
                              {member.name}
                            </h4>

                            <div className="w-full space-y-3 pt-4 border-t border-white/10">
                              <div className="flex items-center justify-center gap-2 text-gray-400 text-sm group-hover:text-white transition-colors">
                                <FaEnvelope className="text-[var(--secondary)]" />
                                <span className="truncate max-w-[150px]">{member.email}</span>
                              </div>
                              <div className="flex items-center justify-center gap-2 text-gray-400 text-sm group-hover:text-white transition-colors">
                                <FaPhone className="text-green-400" />
                                <span>{member.phone}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;