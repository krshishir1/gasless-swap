import React from 'react';
import { Header } from './components/Header';
import { SwapInterface } from './components/SwapInterface';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-white overflow-hidden">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center p-4 relative">
        {/* Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="z-10 w-full">
           <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-2">
              Zero Gas. Infinite Possibilities.
            </h1>
            <p className="text-slate-400">Trade tokens without holding ETH for gas fees.</p>
          </div>
          
          <SwapInterface />
        </div>
      </main>

      <footer className="py-6 text-center text-slate-600 text-sm">
        <p>Built with Wagmi + RainbowKit + Viem</p>
      </footer>
    </div>
  );
};

export default App;
