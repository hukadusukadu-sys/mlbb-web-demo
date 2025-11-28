import React from 'react';
import { HeroData } from '../types';
import { X, ShieldAlert, Swords, BrainCircuit } from 'lucide-react';

interface HeroDetailsProps {
  hero: HeroData;
  onClose: () => void;
}

export const HeroDetails: React.FC<HeroDetailsProps> = ({ hero, onClose }) => {
  const imageId = hero.name.length * 7 + 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700 shadow-2xl relative flex flex-col md:flex-row">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-red-500/50 rounded-full text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Col: Visuals & Lore */}
        <div className="w-full md:w-1/3 relative bg-slate-950">
           <div className="h-64 md:h-full w-full relative">
               <img 
                  src={`https://picsum.photos/id/${imageId}/400/800`} 
                  alt={hero.name} 
                  className="w-full h-full object-cover opacity-60"
               />
               <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent"></div>
               <div className="absolute bottom-6 left-6 right-6">
                   <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 display-font mb-1">{hero.name}</h2>
                   <p className="text-lg text-slate-300 font-light mb-4">{hero.title}</p>
                   
                   <div className="mb-4">
                       <h4 className="text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">Lore</h4>
                       <p className="text-sm text-slate-400 leading-relaxed italic border-l-2 border-yellow-600 pl-3">
                           "{hero.loreShort}"
                       </p>
                   </div>
               </div>
           </div>
        </div>

        {/* Right Col: Stats & Skills */}
        <div className="w-full md:w-2/3 p-6 md:p-8 space-y-8">
            
            {/* Skills Section */}
            <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
                    <BrainCircuit className="text-cyan-400" /> Skills
                </h3>
                <div className="space-y-4">
                    {hero.skills.map((skill, idx) => (
                        <div key={idx} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 hover:border-cyan-500/30 transition-colors">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-cyan-300 font-bold font-rajdhani">{skill.name}</span>
                                <span className="text-[10px] uppercase tracking-wider bg-slate-700 text-slate-300 px-2 py-0.5 rounded">
                                    {skill.type}
                                </span>
                            </div>
                            <p className="text-sm text-slate-400 leading-snug">{skill.description}</p>
                            {skill.cooldown && <p className="text-xs text-slate-500 mt-2">CD: {skill.cooldown}</p>}
                        </div>
                    ))}
                </div>
            </div>

            {/* Build Section */}
            <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
                    <Swords className="text-yellow-500" /> Recommended Build
                </h3>
                <div className="flex flex-wrap gap-2">
                    {hero.recommendedBuild.map((item, idx) => (
                        <div key={idx} className="bg-slate-800 p-2 rounded border border-slate-700 text-xs text-yellow-100 flex items-center gap-2">
                            <div className="w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center text-[8px] border border-yellow-600">IMG</div>
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            {/* Matchups */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-900/10 p-4 rounded-lg border border-green-900/30">
                    <h4 className="text-sm font-bold text-green-400 mb-2 uppercase tracking-wide">Strong Against</h4>
                    <div className="flex flex-wrap gap-2">
                        {hero.counters.map((c, i) => (
                            <span key={i} className="text-xs bg-slate-800 text-green-200 px-2 py-1 rounded">{c}</span>
                        ))}
                    </div>
                </div>
                <div className="bg-red-900/10 p-4 rounded-lg border border-red-900/30">
                    <h4 className="text-sm font-bold text-red-400 mb-2 flex items-center gap-1 uppercase tracking-wide">
                        <ShieldAlert className="w-3 h-3" /> Counters
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {hero.counteredBy.map((c, i) => (
                            <span key={i} className="text-xs bg-slate-800 text-red-200 px-2 py-1 rounded">{c}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Strategy Tip */}
            <div className="bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="text-blue-400 font-bold mb-1 text-sm">Pro Tip</h4>
                <p className="text-sm text-slate-300 italic">
                    {hero.tips}
                </p>
            </div>

        </div>
      </div>
    </div>
  );
};
