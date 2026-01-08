import React, { useEffect, useRef } from 'react';
import sponcer1 from "../assets/Asset.png";
import sponcer2 from "../assets/eventbomb.png";
import sponcer3 from "../assets/martech.jpeg";
import sponcer4 from "../assets/nedfi.png";
import sponcer5 from "../assets/the_highlander.jpeg";
import sponcer6 from "../assets/the_nakhyatra.jpeg";
import sponcer7 from "../assets/unionbank.png";
import sponcer8 from "../assets/xamtech.png";

const Sponsors = () => {
  const sponsors = [
    { id: 1, name: 'Sponsor1', image: sponcer1 },
    { id: 2, name: 'Sponsor2', image: sponcer2 },
    { id: 3, name: 'Sponsor3', image: sponcer3 },
    { id: 4, name: 'Sponsor4', image: sponcer4 },
    { id: 5, name: 'Sponsor5', image: sponcer5 },
    { id: 6, name: 'Sponsor6', image: sponcer6 },
    { id: 7, name: 'Sponsor7', image: sponcer7 },
    { id: 8, name: 'Sponsor8', image: sponcer8 },
  ];

  const scrollRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.8;
    let isPaused = false;

    const scroll = () => {
      if (!isPaused) {
        scrollPosition += scrollSpeed;
        const maxScroll = scrollContainer.scrollWidth / 3;

        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }

        scrollContainer.style.transform = `translate3d(-${scrollPosition}px, 0, 0)`;
      }
      animationRef.current = requestAnimationFrame(scroll);
    };

    animationRef.current = requestAnimationFrame(scroll);

    const handleMouseEnter = () => {
      isPaused = true;
    };

    const handleMouseLeave = () => {
      isPaused = false;
    };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section
      id='Sponcers'
      className='min-h-[60vh] w-full bg-[var(--bg-dark)] relative flex flex-col justify-center items-center py-20 overflow-hidden'
    >
      <div className="absolute inset-0 bg-blue-900/10 blur-[80px]" />
      
      <div className="z-10 text-center mb-12">
        <h2 className="text-4xl md:text-6xl text-white font-bold tracking-widest drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          OUR SPONSORS
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent mx-auto mt-4" />
      </div>

      <div className='flex flex-col w-full px-4 h-64 justify-center items-center relative z-10'>
        <div className='relative w-full h-full flex overflow-hidden justify-center items-center'>
          <div className='absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[var(--bg-dark)] to-transparent z-20 pointer-events-none'></div>
          <div className='absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[var(--bg-dark)] to-transparent z-20 pointer-events-none'></div>

          <div
            ref={scrollRef}
            className='flex gap-16 items-center'
            style={{
              willChange: 'transform',
              backfaceVisibility: 'hidden',
              perspective: '1000px'
            }}
          >
            {[...Array(3)].map((_, setIndex) => (
              <React.Fragment key={setIndex}>
                {sponsors.map((sponsor) => (
                  <div
                    key={`${setIndex}-${sponsor.id}`}
                    className='flex-shrink-0 w-64 h-40 glass-panel flex items-center justify-center rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] hover:bg-white/5 group'
                  >
                    <img
                      src={sponsor.image}
                      alt={sponsor.name}
                      className='w-32 h-20 object-contain group-hover:grayscale-0 transition-all duration-300 drop-shadow-md'
                    />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;