import React, { useEffect, useState, useRef } from "react";
import ideaimg from "../assets/ideaimg.png";
import { motion, animate, useInView } from "framer-motion";
import { HiLightBulb, HiUserGroup, HiSparkles } from "react-icons/hi";

const CountUp = ({ value, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimatedRef.current) {
      hasAnimatedRef.current = true;
      const controls = animate(0, value, {
        duration: 1.5,
        ease: "easeOut",
        onUpdate(latest) {
          setCount(Math.round(latest));
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  const stats = [
    { value: 145, suffix: "K+", label: "Footfall", icon: HiUserGroup, color: "text-blue-400" },
    { value: 45, suffix: "+", label: "Competitions", icon: HiSparkles, color: "text-pink-400" },
    { value: 100, suffix: "+", label: "Events", icon: HiLightBulb, color: "text-yellow-400" },
  ];

  return (
    <section id="About" className="relative w-full py-20 lg:py-32 overflow-hidden">
       <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/10 blur-[100px] pointer-events-none" />
       
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div
            className="relative flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] blur-[60px] opacity-20" />
            <motion.div
               whileHover={{ rotateY: 10, rotateX: -10 }}
               transition={{ type: "spring", stiffness: 100 }}
               className="relative z-10"
            >
               <img
                src={ideaimg}
                alt="Idea"
                className="w-full max-w-sm lg:max-w-md drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform -rotate-[5deg]"
                
               />
                
            </motion.div>
          </motion.div>

          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
          <div>
  <h2 className="text-5xl lg:text-7xl font-bold leading-tight">
    About <span className="text-gradient">Us</span>
  </h2>

  <p className="mt-3 text-sm lg:text-base font-medium tracking-wide text-gray-400">
    ASSAM INSTITUTE OF MANAGEMENT · Since 1988
  </p>
</div>
            
            <div className="glass-panel p-8 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-[var(--secondary)]/30 transition-colors">
               <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[var(--primary)] to-[var(--secondary)]" />
               <p className="text-gray-300 leading-relaxed text-lg font-light">
                The Annual Cultural cum Business Festival hosted by the Assam Institute of Management! Join us for a vibrant celebration that nurtures talent, encourages holistic growth, and provides a platform for individuals to shine. Our festival features a diverse range of events including music festivals, intellectual quizzes, engaging debates, and captivating art and culture displays.
                <br/><br/>
                At <span className="text-white font-semibold">AIMQUEST</span>, we believe in fostering a spirit of camaraderie, exploration, and celebration. It's more than just an event; it's a melting pot of ideas, cultures, and talents, inspiring, entertaining, and uniting individuals from all walks of life. Don't miss out on this exciting opportunity to showcase your skills and passions while experiencing the magic of AIMQUEST
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="glass-panel p-4 lg:p-6 rounded-2xl flex flex-col items-center justify-center gap-2 text-center group hover:-translate-y-2 transition-transform duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <stat.icon className={`text-3xl ${stat.color} mb-2 group-hover:scale-110 transition-transform`} />
                  <span className="text-2xl lg:text-4xl font-bold text-white">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-xs uppercase tracking-wider text-gray-400 font-medium">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;