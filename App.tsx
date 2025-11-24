import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageUploader from './components/ImageUploader';
import ResultsDisplay from './components/ResultsDisplay';
import { analyzeSmileImage } from './services/geminiService';
import { AnalysisResult } from './types';

function App() {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = async (base64: string) => {
    setImage(base64);
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeSmileImage(base64);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || "Ocurrió un error inesperado.");
      setImage(null);
    } finally {
      setLoading(false);
    }
  };

  const resetApp = () => {
    setImage(null);
    setAnalysis(null);
    setError(null);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        
        {/* Hero / Introduction (Only show when no results) */}
        {!analysis && !loading && (
          <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
              Descubre el tono real de <span className="text-blue-600">tu sonrisa</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Sube una selfie y nuestra IA comparará tus dientes con la escala profesional VITA para recomendarte el tratamiento ideal.
            </p>
          </div>
        )}

        {/* Upload State */}
        {!image && !analysis && (
          <ImageUploader onImageSelected={handleImageSelect} isLoading={loading} />
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <div className="relative w-24 h-24 mb-6">
              <div className="absolute inset-0 border-t-4 border-blue-200 border-solid rounded-full animate-spin"></div>
              <div className="absolute inset-0 border-t-4 border-blue-600 border-solid rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
            <h3 className="text-xl font-semibold text-slate-800 animate-pulse">Analizando pigmentación...</h3>
            <p className="text-slate-500 mt-2">Comparando con 16 tonos oficiales</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-md mx-auto bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center shadow-sm">
            <p className="font-bold mb-2">Error</p>
            <p>{error}</p>
            <button 
              onClick={resetApp}
              className="mt-4 text-sm font-semibold underline hover:text-red-800"
            >
              Intentar de nuevo
            </button>
          </div>
        )}

        {/* Results State */}
        {analysis && image && (
          <ResultsDisplay 
            image={image} 
            result={analysis} 
            onReset={resetApp} 
          />
        )}

      </main>

      <Footer />
    </div>
  );
}

export default App;
