// Shared resources data: used by BOTH the Resources page and the Home page "Helpful Resources" section,
// so whatever is uploaded from /admin shows up in both places automatically.
import { createPublicClient } from '@/lib/supabase/public';
import { Paper } from '@/lib/supabase/types';

// Papers uploaded by admins from /admin (newest first). Returns [] if Supabase is unavailable.
export async function getUploadedPapers(): Promise<Paper[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];
    const { data } = await supabase.from('papers').select('*').order('uploaded_at', { ascending: false });
    return data && data.length > 0 ? data : [];
  } catch (err) {
    console.error('Error querying research papers:', err);
    return [];
  }
}

// Built-in papers that ship with the website
export const STATIC_PAPERS: Paper[] = [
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

// Item shown on the Home page cards
export interface HomeResource {
  id: string;
  title: string;
  description: string;
  href: string;
  external: boolean;
  image?: string; // papers have no cover image, so they get a styled PDF cover
}

// Built-in guide cards (they appear after any newly uploaded papers).
// Images are the same ones the live homepage uses. To use your own, put files in /public/images and change the paths.
const GUIDES: HomeResource[] = [
  { id: 'guide-sql', title: 'SQL Basics Cheat Sheet', description: 'Essential query cheat sheet for SQL & databases.', href: '/resources', external: false, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80' },
  { id: 'guide-powerbi', title: 'Power BI Resources', description: 'Data modeling and dashboard guides.', href: '/resources', external: false, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80' },
  { id: 'guide-sixsigma', title: 'Six Sigma Guidance', description: 'Process improvement and quality control notes.', href: '/resources', external: false, image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=400&q=80' },
  { id: 'guide-excel', title: 'Top 50 Excel Questions', description: 'Interview questions for data analyst roles.', href: '/resources', external: false, image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=400&q=80' },
];

// Latest N resources: newest uploaded PDFs first, then the built-in guides, then built-in papers
export async function getLatestResources(limit = 4): Promise<HomeResource[]> {
  const uploaded = await getUploadedPapers();
  const toCard = (p: Paper): HomeResource => ({
    id: p.id,
    title: p.title,
    description: `${p.month} · PDF document`,
    href: p.file_url,
    external: true,
  });
  return [...uploaded.map(toCard), ...GUIDES, ...STATIC_PAPERS.map(toCard)].slice(0, limit);
}
