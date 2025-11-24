import React from 'react';
import { VITA_SHADES } from '../constants';

interface ShadeVisualizerProps {
  currentShadeCode?: string;
}

const ShadeVisualizer: React.FC<ShadeVisualizerProps> = ({ currentShadeCode }) => {
  return (
    <div className="w-full mt-8 overflow-x-auto pb-4">
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 text-center">Escala Oficial VITA</h3>
      <div className="flex justify-between items-end gap-1 min-w-[600px] px-2 h-32">
        {VITA_SHADES.map((shade, index) => {
          const isSelected = currentShadeCode === shade.code;
          // Calculate height for a curve effect or just varying heights
          const height = isSelected ? 'h-24' : 'h-16';
          
          return (
            <div key={shade.code} className="flex flex-col items-center group relative">
              
              {/* Tooltip for Category */}
              <div className="opacity-0 group-hover:opacity-100 absolute -top-12 bg-slate-800 text-white text-[10px] px-2 py-1 rounded transition-opacity whitespace-nowrap z-10 pointer-events-none">
                {shade.label}
              </div>

              {/* Tooth representation */}
              <div 
                className={`w-8 rounded-t-lg shadow-sm border border-slate-200 transition-all duration-500 ease-out flex items-end justify-center pb-2
                  ${isSelected ? 'h-28 -translate-y-2 shadow-xl ring-2 ring-blue-500 z-10 scale-110' : 'h-20 hover:h-24 opacity-80 hover:opacity-100'}
                `}
                style={{ backgroundColor: shade.color }}
              >
                {isSelected && (
                  <div className="absolute -top-8 animate-bounce">
                    <svg className="w-6 h-6 text-blue-600 fill-current" viewBox="0 0 24 24">
                       <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </div>
                )}
              </div>
              
              {/* Label */}
              <span className={`mt-2 text-xs font-bold ${isSelected ? 'text-blue-600' : 'text-slate-400'}`}>
                {shade.code}
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] text-slate-400 font-medium px-2 mt-2 min-w-[600px]">
        <span>Más Blanco</span>
        <span>Más Oscuro</span>
      </div>
    </div>
  );
};

export default ShadeVisualizer;
