'use client';

// PreviousTeams: tab buttons (Team 2025-26 / Team 2024-25) that show past teams with photo + designation.
// Data comes from lib/teamTenures.ts

import { useState } from 'react';
import { TENURES } from '@/lib/teamTenures';

export default function PreviousTeams() {
  const [activeId, setActiveId] = useState(TENURES[0].id);
  const tenure = TENURES.find((t) => t.id === activeId) ?? TENURES[0];

  // Top leadership (count set per year in lib/teamTenures.ts) is shown bigger
  const leaders = tenure.members.slice(0, tenure.leaderCount);
  const others = tenure.members.slice(tenure.leaderCount);

  const Card = ({ name, role, image, big }: { name: string; role: string; image: string; big?: boolean }) => (
    <div className="group relative rounded-3xl bg-[#0a0e1a] border border-white/10 overflow-hidden hover:border-[#2fe1ff]/50 hover:shadow-[0_0_30px_rgba(47,225,255,0.15)] transition-all duration-300">
      <div className={`relative w-full overflow-hidden bg-black ${big ? 'h-72' : 'h-60'}`}>
        <img
          src={encodeURI(tenure.folder + image)}
          alt={`${name} - ${role}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-transparent to-transparent"></div>
      </div>
      <div className="p-4 -mt-6 relative z-10">
        <h4 className="text-lg font-bold text-white group-hover:text-[#2fe1ff] transition-colors">{name}</h4>
        <span className="text-xs font-bold text-[#1090ff] tracking-widest uppercase block mt-0.5">{role}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-10">
      <div className="text-center space-y-2">
        <p className="section-kicker">PAST TENURES</p>
        <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-wider">Our Previous Teams</h3>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-3">
        {TENURES.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveId(t.id)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold border transition-colors cursor-pointer ${
              activeId === t.id
                ? 'bg-[#1090ff] border-[#1090ff] text-white'
                : 'bg-white/5 border-white/15 text-white/70 hover:text-white hover:border-[#1090ff]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Leadership */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 ${tenure.leaderCount === 6 ? 'xl:grid-cols-6' : 'xl:grid-cols-5'}`}>
        {leaders.map((m, i) => (
          <Card key={`${tenure.id}-l-${i}`} {...m} big />
        ))}
      </div>

      {/* Everyone else */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {others.map((m, i) => (
          <Card key={`${tenure.id}-o-${i}`} {...m} />
        ))}
      </div>
    </div>
  );
}
