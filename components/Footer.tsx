import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-8 mt-auto">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} LumiSmile AI. 
        </p>
        <p className="text-xs text-slate-400 mt-2 max-w-md mx-auto">
          Descargo de responsabilidad: Esta herramienta utiliza inteligencia artificial para fines estimativos y no sustituye el diagnóstico de un odontólogo profesional.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
