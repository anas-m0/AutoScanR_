import { Monitor, Globe } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4f7f9] font-sans text-slate-900 flex flex-col">
      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="text-center mb-16">
          {/* Big Logo */}
          <div className="flex items-center justify-center italic font-black text-6xl md:text-8xl tracking-tighter mb-12">
            <span className="text-[#1a2b4c]">AUTO</span>
            <span className="text-[#009cb8]">SCAN</span>
            <span className="text-[#009cb8]">R</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-[#1a2b4c] mb-4 tracking-tight">Portail d'accès.</h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium">Sélectionnez l'interface à laquelle vous souhaitez accéder.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          {/* Card 1: Borne */}
          <a 
            href="https://borne.autoscanr.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white rounded-[2rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,156,184,0.12)] transition-all duration-300 border border-slate-100 hover:border-[#009cb8]/30 flex flex-col items-center text-center cursor-pointer transform hover:-translate-y-2"
          >
            <div className="w-24 h-24 rounded-3xl bg-[#f4f7f9] group-hover:bg-[#009cb8] group-hover:text-white text-[#009cb8] flex items-center justify-center mb-8 transition-colors duration-300">
              <Monitor size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-3xl font-black text-[#1a2b4c] mb-4 tracking-tight">Interface Borne</h2>
            <p className="text-slate-500 text-lg mb-8">Accédez à l'application de la borne pour l'identification et le scan des véhicules.</p>
            
            <div className="mt-auto px-8 py-4 rounded-2xl bg-[#009cb8] text-white font-bold text-lg w-full group-hover:bg-[#008ba3] transition-colors shadow-lg shadow-[#009cb8]/20">
              Ouvrir la borne
            </div>
          </a>

          {/* Card 2: Site Web */}
          <a 
            href="https://www.autoscanr.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white rounded-[2rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,156,184,0.12)] transition-all duration-300 border border-slate-100 hover:border-[#009cb8]/30 flex flex-col items-center text-center cursor-pointer transform hover:-translate-y-2"
          >
            <div className="w-24 h-24 rounded-3xl bg-[#f4f7f9] group-hover:bg-[#009cb8] group-hover:text-white text-[#009cb8] flex items-center justify-center mb-8 transition-colors duration-300">
              <Globe size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-3xl font-black text-[#1a2b4c] mb-4 tracking-tight">Site Web</h2>
            <p className="text-slate-500 text-lg mb-8">Visitez le site web officiel de l'entreprise pour plus d'informations et de services.</p>
            
            <div className="mt-auto px-8 py-4 rounded-2xl bg-[#009cb8] text-white font-bold text-lg w-full group-hover:bg-[#008ba3] transition-colors shadow-lg shadow-[#009cb8]/20">
              Visiter le site
            </div>
          </a>
        </div>
      </main>
    </div>
  );
}
