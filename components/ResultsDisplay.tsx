import React from 'react';
import { AnalysisResult } from '../types';
import ShadeVisualizer from './ShadeVisualizer';

interface ResultsDisplayProps {
  image: string;
  result: AnalysisResult;
  onReset: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ image, result, onReset }) => {
  // Determine color based on whitening potential
  const potentialColor = {
    'High': 'text-green-600 bg-green-50 border-green-200',
    'Medium': 'text-yellow-600 bg-yellow-50 border-yellow-200',
    'Low': 'text-orange-600 bg-orange-50 border-orange-200',
    'None': 'text-slate-600 bg-slate-50 border-slate-200',
  }[result.whiteningPotential] || 'text-blue-600 bg-blue-50';

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      
      <div className="grid md:grid-cols-2 gap-8 items-start mb-12">
        {/* User Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-white">
            <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                Tu Sonrisa
            </div>
          <img src={image} alt="User smile" className="w-full h-80 object-cover" />
        </div>

        {/* Result Card */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col h-full justify-center">
            <div className="mb-6">
                <span className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Tono Detectado</span>
                <div className="flex items-center gap-4 mt-2">
                    <h2 className="text-6xl font-bold text-slate-800">{result.shade}</h2>
                    <div className="h-12 w-[1px] bg-slate-200 mx-2"></div>
                    <div>
                        <p className="text-lg font-medium text-slate-700 leading-snug">{result.description}</p>
                    </div>
                </div>
            </div>

            <div className={`p-4 rounded-xl border ${potentialColor} mb-6`}>
                <p className="text-xs font-bold uppercase opacity-80 mb-1">Potencial de Blanqueamiento</p>
                <p className="font-semibold text-lg">{result.whiteningPotential === 'None' ? 'Mantenimiento' : result.whiteningPotential}</p>
            </div>

            <div className="space-y-4">
                <h3 className="font-bold text-slate-800">Recomendación Profesional:</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                    {result.recommendation}
                </p>
                
                <button 
                  onClick={() => window.alert("Esta función conectaría con el sistema de citas de la clínica.")}
                  className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-lg shadow-blue-600/20"
                >
                    Agendar Limpieza o Blanqueamiento
                </button>
            </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <ShadeVisualizer currentShadeCode={result.shade} />
      </div>

      <div className="text-center mt-12">
        <button 
            onClick={onReset}
            className="text-slate-500 hover:text-slate-800 underline decoration-slate-300 underline-offset-4 font-medium"
        >
            Analizar otra sonrisa
        </button>
      </div>

    </div>
  );
};

export default ResultsDisplay;
