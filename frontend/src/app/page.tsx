"use client";

import React, { useState, useEffect } from 'react';

interface TelemetryState {
  position: { x: number; y: number; z: number };
  orientation: { yaw: number };
  battery: number;
  status: string;
  hazard_detected: boolean;
  current_action: string;
  map_data: number[][];
}

export default function Dashboard() {
  const [telemetry, setTelemetry] = useState<TelemetryState>({
    position: { x: 0, y: 0, z: 0 },
    orientation: { yaw: 0 },
    battery: 100,
    status: "CONNECTING",
    hazard_detected: false,
    current_action: "Initializing...",
    map_data: []
  });

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws/telemetry');
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setTelemetry(prev => ({
        ...data,
        map_data: data.map_update || prev.map_data
      }));
    };
    return () => ws.close();
  }, []);

  const handleStop = async () => {
    try {
      await fetch('http://localhost:8000/control', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'EMERGENCY_STOP' })
      });
    } catch (err) {
      console.error("Failed to stop:", err);
    }
  };

  const handleReset = async () => {
    try {
      await fetch('http://localhost:8000/control', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'RESET' })
      });
    } catch (err) {
      console.error("Failed to reset:", err);
    }
  };

  const handleMove = async (linear: number, angular: number) => {
    try {
      await fetch('http://localhost:8000/control', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'MOVE', linear, angular })
      });
    } catch (err) {
      console.error("Failed to move:", err);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Top Bar Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 flex flex-col gap-2">
          <span className="text-sm text-slate-400 uppercase font-semibold">Battery</span>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white max-w-[120px] truncate">{telemetry.battery.toFixed(1)}%</span>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div 
                className={`h-full transition-all duration-500 ${telemetry.battery > 20 ? 'bg-green-500' : 'bg-red-500'}`}
                style={{ width: `${telemetry.battery}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400 uppercase font-semibold">Status</span>
            {telemetry.status === 'STOPPED' && (
              <button onClick={handleReset} className="text-[10px] text-blue-400 hover:underline">RESET SYSTEM</button>
            )}
          </div>
          <span className={`text-2xl font-bold ${telemetry.status === 'AUTONOMOUS' ? 'text-blue-400' : 'text-red-500'}`}>
            {telemetry.status}
          </span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${telemetry.status === 'AUTONOMOUS' ? 'bg-blue-500 animate-ping' : 'bg-red-500'}`}></div>
            <span className="text-xs text-slate-500">{telemetry.current_action}</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col gap-2">
          <span className="text-sm text-slate-400 uppercase font-semibold">Coordinates</span>
          <div className="flex flex-col">
            <span className="text-xl font-mono text-white">X: {telemetry.position.x.toFixed(2)}</span>
            <span className="text-xl font-mono text-white">Y: {telemetry.position.y.toFixed(2)}</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col gap-2 border-red-500/20">
          <span className="text-sm text-slate-400 uppercase font-semibold">Hazards</span>
          <span className={`text-2xl font-bold ${telemetry.hazard_detected ? 'text-red-500' : 'text-green-500'}`}>
            {telemetry.hazard_detected ? '⚠️ DETECTED' : '✓ CLEAR'}
          </span>
          <span className="text-xs text-slate-500">Computer Vision active</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Real-time Map Visualization Placeholder */}
        <div className="lg:col-span-2 glass-card h-[500px] relative overflow-hidden flex items-center justify-center bg-[#0a0c10]">
          <div className="absolute top-6 left-6 z-10 flex items-center gap-3">
             <div className="px-3 py-1 bg-black/50 backdrop-blur rounded-md border border-white/10 text-xs text-slate-400 font-mono">
                LIVE LIDAR FEED
             </div>
          </div>
          {/* Mock Map Grid */}
          <div className="w-[800px] h-[800px] border border-blue-500/10 rounded-full flex items-center justify-center absolute opacity-20">
             <div className="w-[600px] h-[600px] border border-blue-500/10 rounded-full flex items-center justify-center">
                <div className="w-[400px] h-[400px] border border-blue-500/10 rounded-full flex items-center justify-center">
                   <div className="w-[200px] h-[200px] border border-blue-500/10 rounded-full"></div>
                </div>
             </div>
          </div>
          {/* Occupancy Grid Mapping */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-40">
             {telemetry.map_data?.map((row: number[], i: number) => (
                row.map((cell: number, j: number) => (
                   cell === 1.0 && (
                      <div 
                        key={`${i}-${j}`}
                        className="absolute w-2 h-2 bg-blue-400/30 rounded-sm"
                        style={{
                           left: `calc(50% + ${(i - 10) * 10}px)`,
                           top: `calc(50% + ${(j - 10) * 10}px)`
                        }}
                      ></div>
                   )
                ))
             ))}
          </div>

          {/* Robot Representation */}
          <div 
            className="w-8 h-8 bg-blue-500 rounded-lg absolute shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-500"
            style={{ 
              transform: `translate(${telemetry.position.x * 50}px, ${telemetry.position.y * -50}px) rotate(${telemetry.orientation.yaw}deg)` 
            }}
          >
             <div className="w-1 h-4 bg-white/50 absolute -top-4 left-3.5 rounded-full"></div>
          </div>
          
          <div className="text-slate-700 font-bold text-6xl tracking-widest pointer-events-none opacity-5">
            LUNAR TERRAIN
          </div>
        </div>

        {/* Camera Feed / Logs */}
        <div className="flex flex-col gap-8">
           <div className="glass-card flex-1 min-h-[234px] relative bg-black flex items-center justify-center border-white/5">
              <span className="text-xs text-slate-600 uppercase tracking-widest font-bold">Primary Camera Feed Unavailable</span>
              <div className="absolute top-4 left-4 flex gap-2">
                 <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                 <span className="text-[10px] text-red-500 font-bold uppercase">No Signal</span>
              </div>
           </div>
           
           <div className="glass-card p-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-white uppercase flex items-center justify-between">
                System Logs
                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-400 font-normal">Real-time</span>
              </h3>
              <div className="flex flex-col gap-2 font-mono text-[11px] max-h-[100px] overflow-y-auto">
                 <p className="text-blue-400">[info] RL Agent initialized: PPO-Navigator-v1</p>
                 <p className="text-green-400">[success] EKF Sensor Fusion active</p>
                 <p className="text-slate-500">[telemetry] Pos: {telemetry.position.x.toFixed(3)}, {telemetry.position.y.toFixed(3)}</p>
                 {telemetry.status === 'STOPPED' && <p className="text-red-500 font-bold">[ALARM] System Emergency Stop Engaged</p>}
                 <p className="text-slate-500">[telemetry] Pos: {telemetry.position.x.toFixed(3)}, {telemetry.position.y.toFixed(3)}</p>
              </div>
           </div>

           <div className="glass-card p-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-white uppercase">Remote Override</h3>
              <div className="grid grid-cols-3 gap-2">
                 <div/>
                 <ControlButton label="▲" onClick={() => handleMove(0.5, 0)} />
                 <div/>
                 <ControlButton label="◄" onClick={() => handleMove(0, 0.5)} />
                 <ControlButton label="■" onClick={() => handleMove(0, 0)} color="bg-slate-700" />
                 <ControlButton label="►" onClick={() => handleMove(0, -0.5)} />
                 <div/>
                 <ControlButton label="▼" onClick={() => handleMove(-0.5, 0)} />
                 <div/>
              </div>
              <p className="text-[10px] text-slate-500 text-center italic">Override latency: ~45ms</p>
           </div>
        </div>
      </div>
    </div>
  );
}

interface ControlButtonProps {
  label: string;
  onClick: () => void;
  color?: string;
}

function ControlButton({ label, onClick, color = "bg-blue-600/20" }: ControlButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={`h-12 flex items-center justify-center rounded-lg border border-white/5 hover:bg-blue-600/40 transition-all text-xl ${color}`}
    >
      {label}
    </button>
  );
}
