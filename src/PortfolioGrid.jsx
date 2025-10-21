import React, { useEffect, useState } from 'react';
import { BentoGrid } from 'react-bento';
import vitruvianMan from './vitruvian-man-by-leonardo-da-vinci-luxury-gold-texture-illustration-isolated-on-black-background-vector.jpg';
import haven from './haven.png';
import front from './front.png';
import ordra from './ordra.png';

const PerthTimeOverlay = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const perthTime = new Date().toLocaleString('en-AU', {
        timeZone: 'Australia/Perth',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setTime(perthTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full">
      <img 
        src={vitruvianMan} 
        alt="Vitruvian Man"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div 
          className="text-center"
          style={{
            fontFamily: 'Times New Roman, serif',
            color: '#efefef'
          }}
        >
          <div 
            className="font-bold mb-2"
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 3rem)',
              lineHeight: '1.2'
            }}
          >
            {time}
          </div>
          <div 
            style={{
              fontSize: 'clamp(0.8rem, 2vw, 1.2rem)',
              lineHeight: '1.2'
            }}
          >
            Perth time
          </div>
        </div>
      </div>
    </div>
  );
};

const PortfolioGrid = () => {
  const [rowHeight, setRowHeight] = useState(() => Math.round(window.innerWidth * 0.2));

  useEffect(() => {
    const handleResize = () => setRowHeight(Math.round(window.innerWidth * 0.2));
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const bentoItems = [
    {
      id: 1,
      title: "Project 1",
      width: 1,
      height: 1,
      color: "bg-gray-100",
      element: <PerthTimeOverlay />
    },
    {
      id: 2,
      title: "Haven",
      width: 3,
      height: 1,
      color: "bg-gray-100",
      element: (
        <img 
          src={haven} 
          alt="Haven"
          className="w-full h-full object-cover"
        />
      )
    },
    {
      id: 3,
      title: "Ordra",
      width: 2,
      height: 1,
      color: "bg-gray-100",
      element: (
        <img 
          src={ordra} 
          alt="Ordra"
          className="w-full h-full object-cover"
        />
      )
    },
    {
      id: 4,
      title: "Front",
      width: 1,
      height: 1,
      color: "bg-gray-100",
      element: (
        <img 
          src={front} 
          alt="Front"
          className="w-full h-full object-cover"
        />
      )
    },
    {
      id: 5,
      title: "Project 5",
      width: 1,
      height: 1,
      color: "bg-gray-100",
      element: (
        <img 
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=400&fit=crop&crop=center" 
          alt="Project 5"
          className="w-full h-full object-cover"
        />
      )
    }
  ];

  return (
    <div className="portfolio-grid-section">
            <BentoGrid
              items={bentoItems}
              gridCols={4}
              rowHeight={rowHeight}
              classNames={{
                container: "portfolio-bento-container",
                elementContainer: "portfolio-bento-item"
              }}
            />
    </div>
  );
};

export default PortfolioGrid;
