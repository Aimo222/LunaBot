import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LunaBot | Mission Control",
  description: "Autonomous Lunar Exploration Interface",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen flex bg-[#05070a]`}>
        {/* Sidebar */}
        <aside className="w-64 border-r border-white/10 flex flex-col p-6 gap-8 bg-[#0a0c10]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="font-bold text-white text-xl">L</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">LunaBot</h1>
          </div>
          
          <nav className="flex flex-col gap-2">
            <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 transition-all">
              <span>🛰️</span> Dashboard
            </a>
            <a href="/analytics" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 transition-all">
              <span>📊</span> Analytics
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 transition-all">
              <span>🗺️</span> Terrain Map
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 transition-all">
              <span>🧠</span> AI Models
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 transition-all">
              <span>⚙️</span> Settings
            </a>
          </nav>
          
          <div className="mt-auto p-4 glass-card border-blue-500/20 bg-blue-500/5">
            <p className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-2">System Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm text-slate-300">RT-Sync Active</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col h-screen overflow-hidden">
          <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0c10]/50 backdrop-blur-md sticky top-0 z-10">
            <div className="flex flex-col">
              <h2 className="text-sm font-medium text-slate-500 uppercase tracking-widest">Current Mission</h2>
              <p className="text-lg font-bold text-white">Artemis-III Habitat Support</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-white/5">
                <span className="text-xs text-slate-400 font-mono">LAT: 89.9°S</span>
              </div>
              <button 
                id="emergency-stop-btn"
                className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-all shadow-lg shadow-red-500/20"
              >
                EMERGENCY STOP
              </button>
            </div>
          </header>
          
          <section className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {children}
          </section>
        </main>
      </body>
    </html>
  );
}
