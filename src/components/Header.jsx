import { TreePine, Github } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-eco-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-eco-600 rounded-xl flex items-center justify-center shadow-sm">
            <TreePine size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-eco-800 leading-tight">EcoTrack AI</h1>
            <p className="text-xs text-eco-500 leading-none">Calculadora de Huella de Carbono · MVP</p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 bg-eco-100 text-eco-700 text-xs font-medium px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-eco-500 rounded-full animate-pulse" />
            Análisis IA activo
          </span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100
                       px-2.5 py-1.5 rounded-lg transition-colors"
          >
            <Github size={14} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
