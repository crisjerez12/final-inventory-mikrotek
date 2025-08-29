import React, { useState, useEffect } from 'react';

const RealTimeClock: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => {
      clearInterval(timerId);
    };
  }, []);

  // Format the time for the Philippines timezone in 12-hour format
  const formattedTime = time.toLocaleTimeString('en-PH', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: 'Asia/Manila'
  });

  return (
    <div className="text-center p-2 border-2 border-text-primary bg-background-paper">
      <p className="font-mono text-xl font-bold text-text-primary tracking-wider">{formattedTime}</p>
      <p className="text-xs text-text-primary uppercase">Philippines Time</p>
    </div>
  );
};

export default RealTimeClock;