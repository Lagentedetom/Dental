import React from 'react';
import { APP_NAME } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            L
          </div>
          <h1 className="text-xl font-semibold text-slate-800 tracking-tight">{APP_NAME}</h1>
        </div>
        <nav>
          <button onClick={() => window.location.reload()} className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
            Nuevo Análisis
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
