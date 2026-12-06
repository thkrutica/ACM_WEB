// Resources Page route: Guides, cheat sheets, and monthly research papers uploaded by admins.
// Matches exact video design: "Curated resources to power your tech journey" header with 3D vertical cards & Supabase PDF paper downloads.

import ScrollReveal from '@/components/ScrollReveal';
import ResearchPapersSection from '@/components/ResearchPapersSection';
import { Paper } from '@/lib/supabase/types';
import { getUploadedPapers, STATIC_PAPERS } from '@/lib/resources';

export const metadata = {
  title: 'ACM Delhi Technical Campus | Resources',
  description: 'Curated resources, cheat sheets, guides, and research papers to power your tech journey at ACM DTC.',
};

// Cache this page and refresh it in the background every 60 seconds (much faster than force-dynamic)
export const revalidate = 60;


export default async function ResourcesPage() {
  // Same list the Home page uses, so both always stay in sync
  const dbPapers = await getUploadedPapers();

  const papers: Paper[] = [...dbPapers, ...STATIC_PAPERS];

  return (
    <div className="resources-page space-y-16 py-6">

      {/* ===================================================================
         SECTION 1: HERO HEADER
         Curated resources to power your tech journey
         =================================================================== */}
      <ScrollReveal className="section text-center max-w-4xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Curated resources to power your tech journey
        </h1>
        <p className="text-base md:text-lg text-white/70">
          Hand-picked cheat sheets, technical slides, research papers, and guides to help students learn and build.
        </p>
      </ScrollReveal>

      {/* ===================================================================
         SECTION 2: 3D VERTICAL CHEAT SHEET & RESOURCE PILL CARDS
         Matching the rounded vertical 3D graphics cards from the video
         =================================================================== */}
      <ScrollReveal className="section">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          
          {/* Card 1: POWER BI RESOURCES */}
          <div className="p-6 rounded-3xl bg-black/70 border border-white/15 hover:border-[#1090ff] transition-all space-y-4 flex flex-col justify-between group cursor-pointer shadow-2xl">
            <div className="h-44 rounded-2xl overflow-hidden border border-white/10 relative flex items-center justify-center bg-black/40">
              {/* IMAGE LOCATION: Replace Power BI resource image below */}
              <img
loading="lazy"
decoding="async"
src="/images/POWER%20BI%20Resources.jpeg"
                alt="Power BI Resources"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              {/* END IMAGE LOCATION */}
            </div>
            <div className="text-center flex flex-col items-center">
              <span className="text-xs font-black text-[#2fe1ff] uppercase tracking-widest block mb-2">GUIDE</span>
              <h3 className="text-lg font-black text-white uppercase">POWER BI RESOURCES</h3>
              <p className="text-sm font-medium text-white/70 mt-2">Data modeling, DAX queries, and dashboard blueprints.</p>
            </div>
          </div>

          {/* Card 2: SQL CHEAT SHEET */}
          <div className="p-6 rounded-3xl bg-black/70 border border-white/15 hover:border-[#1090ff] transition-all space-y-4 flex flex-col justify-between group cursor-pointer shadow-2xl">
            <div className="h-44 rounded-2xl overflow-hidden border border-white/10 relative flex items-center justify-center bg-black/40">
              {/* IMAGE LOCATION: Replace SQL cheat sheet image below */}
              <img
loading="lazy"
decoding="async"
src="/images/SQL%20cheatsheet.jpeg"
                alt="SQL Basics Cheat Sheet"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              {/* END IMAGE LOCATION */}
            </div>
            <div className="text-center flex flex-col items-center">
              <span className="text-xs font-black text-[#2fe1ff] uppercase tracking-widest block mb-2">CHEAT SHEET</span>
              <h3 className="text-lg font-black text-white uppercase">SQL CHEAT SHEET</h3>
              <p className="text-sm font-medium text-white/70 mt-2">Essential queries, JOINs, aggregations, and database commands.</p>
            </div>
          </div>

          {/* Card 3: SIX SIGMA GUIDANCE */}
          <div className="p-6 rounded-3xl bg-black/70 border border-white/15 hover:border-[#1090ff] transition-all space-y-4 flex flex-col justify-between group cursor-pointer shadow-2xl">
            <div className="h-44 rounded-2xl overflow-hidden border border-white/10 relative flex items-center justify-center bg-black/40">
              {/* IMAGE LOCATION: Replace Six Sigma guidance image below */}
              <img
loading="lazy"
decoding="async"
src="/images/Six%20Sigma%20Guidance.jpeg"
                alt="Six Sigma Guidance"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              {/* END IMAGE LOCATION */}
            </div>
            <div className="text-center flex flex-col items-center">
              <span className="text-xs font-black text-[#2fe1ff] uppercase tracking-widest block mb-2">NOTES</span>
              <h3 className="text-lg font-black text-white uppercase">SIX SIGMA GUIDANCE</h3>
              <p className="text-sm font-medium text-white/70 mt-2">Quality management, error reduction, and workflow optimization.</p>
            </div>
          </div>

          {/* Card 4: TOP 50 EXCEL QUESTIONS */}
          <div className="p-6 rounded-3xl bg-black/70 border border-white/15 hover:border-[#1090ff] transition-all space-y-4 flex flex-col justify-between group cursor-pointer shadow-2xl">
            <div className="h-44 rounded-2xl overflow-hidden border border-white/10 relative flex items-center justify-center bg-black/40">
              {/* IMAGE LOCATION: Replace Excel questions image below */}
              <img
loading="lazy"
decoding="async"
src="/images/top%2050%20excel%20questions.jpeg"
                alt="Top 50 Excel Questions"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              {/* END IMAGE LOCATION */}
            </div>
            <div className="text-center flex flex-col items-center">
              <span className="text-xs font-black text-[#2fe1ff] uppercase tracking-widest block mb-2">INTERVIEW PREP</span>
              <h3 className="text-lg font-black text-white uppercase">TOP 50 EXCEL QUESTIONS</h3>
              <p className="text-sm font-medium text-white/70 mt-2">VLOOKUP, Pivot Tables, and data analysis interview prep.</p>
            </div>
          </div>

        </div>
      </ScrollReveal>

      {/* ===================================================================
         SECTION 3: MONTHLY RESEARCH PAPERS (SUPABASE STORAGE & DATABASE)
         Admin-uploaded PDF research papers section
         =================================================================== */}
      <ScrollReveal className="section space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Monthly Research Papers</h2>
          <span className="text-xs font-semibold text-[#1090ff] bg-[#1090ff]/10 px-3 py-1 rounded-full border border-[#1090ff]/20">
            Updated via Admin Panel
          </span>
        </div>

        <ResearchPapersSection papers={papers} />
      </ScrollReveal>

    </div>
  );
}
