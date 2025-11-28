import React, { useState, useEffect } from 'react';
import { Search, Info, LayoutGrid, Github } from 'lucide-react';
import { HeroData } from './types';
import { fetchHeroData, generateRandomHeroName } from './services/geminiService';
import { HeroCard } from './components/HeroCard';
import { HeroDetails } from './components/HeroDetails';
import { StrategyChat } from './components/StrategyChat';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [heroes, setHeroes] = useState<HeroData[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedHero, setSelectedHero] = useState<HeroData | null>(null);
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  // Initialize with some popular heroes
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const names = await generateRandomHeroName();
        // For a real app, we might parallelize this or load from a static JSON first
        // Here we just fetch the first one to show functionality, then the user searches
        const firstHero = await fetchHeroData(names[0]);
        setHeroes([firstHero]);
      } catch (e) {
        console.error("Failed to init", e);
      } finally {
        setLoading(false);
        setInitialLoadDone(true);
      }
    };
    init();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    // Check if hero already exists in local list
    const existing = heroes.find(h => h.name.toLowerCase() === searchTerm.toLowerCase());
    if (existing) {
      // Move to top or just highlight - simple here just do nothing as it's visible
      return;
    }

    setLoading(true);
    try {
      const data = await fetchHeroData(searchTerm);
      setHeroes(prev => {
        // Avoid duplicates
        if (prev.find(h => h.name === data.name)) return prev;
        return [data, ...prev];
      });
      setSearchTerm('');
    } catch (err) {
      alert("Hero not found or API busy. Try checking your API key or hero name.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-yellow-500/30">
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-gradient-to-tr from-yellow-600 to-orange-500 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/20">
                <LayoutGrid className="text-white w-6 h-6" />
             </div>
             <div>
                <h1 className="text-2xl font-bold text-white tracking-wider display-font">MLBB <span className="text-yellow-500">Omni-Dex</span></h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em]">Powered by Gemini</p>
             </div>
          </div>

          <form onSubmit={handleSearch} className="w-full md:w-auto relative group">
             <input
               type="text"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               placeholder="Search Hero (e.g., Gusion)..."
               className="w-full md:w-80 bg-slate-900 text-slate-200 border border-slate-700 rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all placeholder:text-slate-600"
             />
             <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-yellow-500 transition-colors" />
             {loading && <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-slate-600 border-t-yellow-500 rounded-full animate-spin"></div>}
          </form>

        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Intro Banner (Only if few heroes) */}
        {!initialLoadDone && (
           <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-12 h-12 border-4 border-slate-700 border-t-yellow-500 rounded-full animate-spin mb-4"></div>
              <p className="text-slate-400 animate-pulse">Summoning Hero Data from the Land of Dawn...</p>
           </div>
        )}

        {initialLoadDone && heroes.length === 0 && (
           <div className="text-center py-20 text-slate-500">
             <p>No heroes summoned yet. Search for a hero to begin.</p>
           </div>
        )}

        {/* Hero Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {heroes.map((hero, index) => (
             <HeroCard key={index} hero={hero} onClick={setSelectedHero} />
          ))}
        </div>

        {/* Empty State / Prompt */}
        {initialLoadDone && heroes.length > 0 && (
           <div className="mt-12 text-center">
              <p className="text-slate-500 text-sm mb-2">Don't see your favorite hero?</p>
              <p className="text-slate-400 text-xs">Search for them above to fetch live data via Gemini AI.</p>
           </div>
        )}

      </main>

      {/* Modals & Overlays */}
      {selectedHero && (
        <HeroDetails hero={selectedHero} onClose={() => setSelectedHero(null)} />
      )}
      
      <StrategyChat />

    </div>
  );
};

export default App;
