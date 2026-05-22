import React, { useState } from 'react';

const F1Dashboard = () => {
  // ----------------------------------------------------
  // 1. THE DATA
  // ----------------------------------------------------
  const drivers = [
    { name: "VER", pace: 96.03, compound: "MEDIUM" },
    { name: "PER", pace: 96.31, compound: "MEDIUM" },
    { name: "SAI", pace: 96.44, compound: "MEDIUM" },
    { name: "NOR", pace: 96.58, compound: "HARD" },
    { name: "PIA", pace: 96.91, compound: "HARD" },
    { name: "ALO", pace: 96.91, compound: "HARD" },
    { name: "LEC", pace: 96.92, compound: "HARD" },
    { name: "RUS", pace: 96.94, compound: "HARD" },
    { name: "HAM", pace: 97.01, compound: "HARD" },
    { name: "STR", pace: 97.72, compound: "SOFT" },
    { name: "TSU", pace: 97.92, compound: "HARD" },
    { name: "HUL", pace: 97.92, compound: "HARD" },
    { name: "SAR", pace: 98.73, compound: "HARD" },
    { name: "BOT", pace: 99.27, compound: "HARD" },
    { name: "MAG", pace: 99.31, compound: "HARD" },
    { name: "OCO", pace: 99.65, compound: "HARD" },
    { name: "GAS", pace: 99.82, compound: "HARD" },
    { name: "ZHO", pace: 103.96, compound: "SOFT" },
  ];

  // ----------------------------------------------------
  // 2. THE LOGIC & MATH (This is where the new code went!)
  // ----------------------------------------------------
  const [activeCompound, setActiveCompound] = useState('ALL');

  const filteredDrivers = drivers.filter((driver) => {
    if (activeCompound === 'ALL') return true;
    return driver.compound === activeCompound;
  });

  // The visual scaling function
  const calculateBarWidth = (pace) => {
    return `${(pace - 90) * 5}%`;
  };

  // The color mapping function
  const getCompoundColor = (compound) => {
    if (compound === 'SOFT') return '#ff4d4d';
    if (compound === 'MEDIUM') return '#ffd700';
    return '#ffffff';
  };

  // ----------------------------------------------------
  // 3. THE USER INTERFACE (The Return Statement)
  // ----------------------------------------------------
  return (
    <div style={{ backgroundColor: '#0a0a0a', color: '#fff', padding: '30px', minHeight: '100vh', fontFamily: 'monospace' }}>
      <h2 style={{ borderBottom: '1px solid #333', paddingBottom: '10px' }}>2024 Japanese GP — Race Pace Telemetry</h2>

      <div style={{ marginBottom: '30px', display: 'flex', gap: '15px' }}>
        <button onClick={() => setActiveCompound('ALL')} style={{ padding: '8px 16px', background: '#222', color: 'white', border: 'none', cursor: 'pointer' }}>ALL</button>
        <button onClick={() => setActiveCompound('SOFT')} style={{ padding: '8px 16px', background: '#222', color: '#ff4d4d', border: '1px solid #ff4d4d', cursor: 'pointer' }}>SOFT</button>
        <button onClick={() => setActiveCompound('MEDIUM')} style={{ padding: '8px 16px', background: '#222', color: '#ffd700', border: '1px solid #ffd700', cursor: 'pointer' }}>MEDIUM</button>
        <button onClick={() => setActiveCompound('HARD')} style={{ padding: '8px 16px', background: '#222', color: '#ffffff', border: '1px solid #ffffff', cursor: 'pointer' }}>HARD</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {filteredDrivers.map((driver) => (
          <div key={driver.name} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>

            <span style={{ fontWeight: 'bold', width: '40px', fontSize: '1.1rem' }}>{driver.name}</span>

            <div style={{ flexGrow: 1, backgroundColor: '#222', height: '24px', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: calculateBarWidth(driver.pace),
                backgroundColor: getCompoundColor(driver.compound),
                transition: 'width 0.5s ease-in-out'
              }} />
            </div>

            <span style={{ width: '70px', textAlign: 'right', color: '#aaa' }}>{driver.pace}s</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default F1Dashboard;