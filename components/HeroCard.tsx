import React from 'react';
import { HeroData } from '../types';
import { Shield, Sword, Zap, Crosshair, Heart, Star } from 'lucide-react';

interface HeroCardProps {
  hero: HeroData;
  onClick: (hero: HeroData) => void;
}

const RoleIcon = ({ role }: { role: string }) => {
  switch (role.toLowerCase()) {
    case 'tank': return <Shield className="w-4 h-4 text-orange-400" />;
    case 'fighter': return <Sword className="w-4 h-4 text-red-500" />;
    case 'assassin': return <Zap className="w-4 h-4 text-purple-400" />;
    case 'marksman': return <Crosshair className="w-4 h-4 text-yellow-400" />;
    case 'support': return <Heart className="w-4 h-4 text-green-400" />;
    case 'mage': return <Star className="w-4 h-4 text-blue-400" />;
    default: return <Star className="w-4 h-4 text-gray-400" />;
  }
};

export const HeroCard: React.FC<HeroCardProps> = ({ hero, onClick }) => {
  // Generate a consistent random image ID based on name length for demo purposes
  const imageId = hero.name.length * 7 + 100; 

  return (
    <div 
      onClick={() => onClick(hero)}
      className="group relative bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-yellow-500/50 transition-all duration-300 cursor-pointer hover:shadow-yellow-500/10 hover:-translate-y-1"
    >
      <div className="h-40 overflow-hidden relative">
         <img 
            src={`https://picsum.photos/id/${imageId}/400/300`} 
            alt={hero.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90"></div>
         <div className="absolute bottom-2 left-3">
             <h3 className="text-xl font-bold text-white tracking-wide display-font">{hero.name}</h3>
             <p className="text-xs text-slate-300 italic">{hero.title}</p>
         </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
           {hero.role.map((r, idx) => (
             <span key={idx} className="flex items-center gap-1 text-xs font-semibold bg-slate-700 px-2 py-1 rounded text-slate-200">
                <RoleIcon role={r} /> {r}
             </span>
           ))}
        </div>
        
        <div className="flex justify-between items-end">
            <div className="text-xs text-slate-400">
                <span className="block mb-1">Specialty:</span>
                <span className="text-yellow-500 font-medium">{hero.specialty}</span>
            </div>
             <div className="text-xs bg-slate-950/50 px-2 py-1 rounded border border-slate-700 text-slate-400">
                BP {hero.price?.battlePoints || 32000}
            </div>
        </div>
      </div>
    </div>
  );
};
