// Resources Page route: Guides, cheat sheets, and monthly research papers uploaded by admins.
// Matches exact video design: "Curated resources to power your tech journey" header with 3D vertical cards & Supabase PDF paper downloads.

import ScrollReveal from '@/components/ScrollReveal';
import ResearchPapersSection from '@/components/ResearchPapersSection';
import { createClient } from '@/lib/supabase/server';
import { Paper } from '@/lib/supabase/types';

export const metadata = {
  title: 'ACM Delhi Technical Campus | Resources',
  description: 'Curated resources, cheat sheets, guides, and research papers to power your tech journey at ACM DTC.',
};

// Force dynamic rendering for Supabase paper downloads query
export const dynamic = 'force-dynamic';

const STATIC_PAPERS: Paper[] = [
  {
    id: 'static-paper-1',
    title: 'AI In Class Activity Exploring Hash Function Quality',
    month: 'Research Paper',
    file_url: encodeURI('/AI In Class Activity Exploring Hash Funtion Quality.pdf'),
  },
  {
    id: 'static-paper-2',
    title: 'Enhancing Technical Knowledge Retrieval Through Hybrid',
    month: 'Research Paper',
    file_url: encodeURI('/Enhancing Technical Knowledge Retrieval Through Hybrid.pdf'),
  },
  {
    id: 'static-paper-3',
    title: 'Evolution of Collective Behavior from Individually Optimized Chemotactic Agents',
    month: 'Research Paper',
    file_url: encodeURI('/Evolution of collective behavior from individually optimized chemotactic agents-1.pdf'),
  },
  {
    id: 'static-paper-4',
    title: 'Evolutionary Generation of Visual Motion',
    month: 'Research Paper',
    file_url: encodeURI('/Evolutionary Generation of Visual Motion.pdf'),
  },
  {
    id: 'static-paper-5',
    title: 'Generating Suggestive Limitations from Research Articles Using LLM and Graph-Based Approach',
    month: 'Research Paper',
    file_url: encodeURI('/Generating Suggestive Limitations from Research Articles Using LLM and Graph-Based Approach.pdf'),
  },
  {
    id: 'static-paper-6',
    title: 'Language Models in the Loop',
    month: 'Research Paper',
    file_url: encodeURI('/Language models in the loop.pdf'),
  },
  {
    id: 'static-paper-7',
    title: 'Stacking Dollars like a Wizard in Disguise: On the Production Culture of Ad Monetization for Hyper Casual Games',
    month: 'Research Paper',
    file_url: encodeURI('/Stacking Dollars like a Wizard in Disguise. On the Production Culture of Ad Monetization for Hyper Casual Games.pdf'),
  },
  {
    id: 'static-paper-8',
    title: 'The Necessity of Machine Learning Theory in Mitigating AI Risk',
    month: 'Research Paper',
    file_url: encodeURI('/The Necessity of machine learnng theory in mitigating AI Risk.pdf'),
  },
];

export default async function ResourcesPage() {
  let dbPapers: Paper[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('papers').select('*').order('uploaded_at', { ascending: false });
    if (data && data.length > 0) {
      dbPapers = data;
    }
  } catch (err) {
    console.error('Error querying research papers:', err);
  }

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
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80"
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
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80"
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
                src="https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=400&q=80"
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
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=400&q=80"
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
