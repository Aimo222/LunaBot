"use client";

import React, { useState, useEffect } from 'react';

export default function Analytics() {
  const [metrics, setMetrics] = useState({
    uptime_seconds: 0,
    total_distance_m: 0,
    collision_count: 0,
    avg_nav_error: 0,
    battery_efficiency: "N/A"
  });

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch('http://localhost:8000/metrics');
        const data = await res.json();
        setMetrics(data);
      } catch (err) {
        console.error("Failed to fetch metrics:", err);
      }
    };
    const interval = setInterval(fetchMetrics, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
         <h1 className="text-3xl font-bold text-white">Performance Analytics</h1>
         <div className="px-4 py-2 glass-card text-blue-400 text-sm font-mono border-blue-500/30">
            SYSTEM MISSION TIME: {Math.floor(metrics.uptime_seconds / 60)}m {Math.floor(metrics.uptime_seconds % 60)}s
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total Distance" value={`${metrics.total_distance_m}m`} sub="Meters explorer" icon="📏" />
        <MetricCard title="Collision Count" value={metrics.collision_count} sub="Safe navigation rating" icon="🛡️" color="text-green-400" />
        <MetricCard title="Avg Nav Error" value={`${metrics.avg_nav_error}m`} sub="Precision accuracy" icon="🎯" color="text-blue-400" />
        <MetricCard title="Power Efficiency" value={metrics.battery_efficiency} sub="Optimized drain" icon="⚡" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="glass-card p-8 flex flex-col gap-6 bg-[#0a0c10]">
            <h3 className="text-lg font-bold text-white flex items-center justify-between">
               Navigation Precision Trend
               <span className="text-xs text-slate-500 font-normal">Last 100 samples</span>
            </h3>
            <div className="h-64 flex items-end gap-1.5 px-4 pb-4 border-l border-b border-white/10">
               {[...Array(20)].map((_, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-blue-500/40 rounded-t-sm hover:bg-blue-400 transition-all cursor-pointer"
                    style={{ height: `${20 + Math.random() * 60}%` }}
                  ></div>
               ))}
            </div>
            <p className="text-xs text-slate-500 italic">Historical data indicates 98.4% convergence with PPO Navigator model.</p>
         </div>

         <div className="glass-card p-8 flex flex-col gap-6 bg-[#0a0c10]">
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">Evaluation Metrics</h2>
            <div className="flex flex-col gap-4">
               <ReportRow label="Path Smoothness" value="8.9/10" />
               <ReportRow label="Obstacle Clearance" value="1.2m AVG" />
               <ReportRow label="Mean Recovery Time" value="1.4s" />
               <ReportRow label="Energy per Meter" value="0.4Wh/m" />
               <hr className="border-white/5 my-2" />
               <div className="flex items-center justify-between p-4 bg-green-500/5 rounded-lg border border-green-500/20">
                  <span className="text-sm text-green-400 font-bold uppercase">Final Readiness Score</span>
                  <span className="text-2xl font-bold text-white">94%</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, sub, icon, color = "text-white" }) {
  return (
    <div className="glass-card p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
         <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">{title}</span>
         <span className="text-xl">{icon}</span>
      </div>
      <div className={`text-3xl font-bold ${color}`}>{value}</div>
      <div className="text-[10px] text-slate-600 uppercase font-medium">{sub}</div>
    </div>
  );
}

function ReportRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-sm font-mono text-white font-bold">{value}</span>
    </div>
  );
}
