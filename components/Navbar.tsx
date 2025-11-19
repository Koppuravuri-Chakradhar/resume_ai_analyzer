
import React from 'react';
import { Briefcase, LayoutDashboard } from 'lucide-react';
import { AppState } from '../types';

interface NavbarProps {
  onNavigate: (state: AppState) => void;
  currentState: AppState;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentState }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-violet-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={() => onNavigate(AppState.LANDING)}
          >
            <div className="bg-gradient-to-br from-violet-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-all duration-300 transform group-hover:scale-105">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <span className="ml-3 text-2xl font-bold text-slate-800 tracking-tight">
              Resume<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">AI</span>
            </span>
          </div>
          
          <div className="flex space-x-1">
            <button 
              onClick={() => onNavigate(AppState.INPUT)} 
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 flex items-center gap-2 ${
                currentState === AppState.INPUT || currentState === AppState.ANALYZING
                ? 'bg-violet-100 text-violet-700' 
                : 'text-slate-500 hover:text-violet-600 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard size={16} />
              Scanner
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
