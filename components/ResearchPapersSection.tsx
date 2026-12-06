'use client';

// ResearchPapersSection component: Displays Monthly Research Papers cards with an interactive PDF preview modal and download action.

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Paper } from '@/lib/supabase/types';

interface ResearchPapersSectionProps {
  papers: Paper[];
}

export default function ResearchPapersSection({ papers }: ResearchPapersSectionProps) {
  const [previewPaper, setPreviewPaper] = useState<Paper | null>(null);
  const [isFrameLoaded, setIsFrameLoaded] = useState(false);

  const openPreview = (paper: Paper) => {
    setIsFrameLoaded(false);
    setPreviewPaper(paper);
  };

  const closePreview = () => {
    setIsFrameLoaded(false);
    setPreviewPaper(null);
  };

  useEffect(() => {
    if (!previewPaper) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewPaper(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewPaper]);

  if (papers.length === 0) {
    return (
      <div className="p-8 rounded-2xl bg-black/40 border border-white/10 text-center text-sm text-white/60">
        No custom research papers uploaded yet. Administrators can upload PDFs directly at{' '}
        <code className="text-[#2fe1ff]">/admin</code>.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {papers.map((paper) => (
          <div
            key={paper.id}
            className="p-5 rounded-2xl bg-black/60 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <span className="text-xs font-bold text-[#2fe1ff] block mb-1">{paper.month}</span>
              <h4 className="text-base font-bold text-white mb-1 break-words">{paper.title}</h4>
              <span className="text-xs text-white/50">PDF Document</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openPreview(paper)}
                className="px-4 py-2 text-xs font-bold rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-white transition-colors cursor-pointer"
              >
                Preview
              </button>
              <a
                href={paper.file_url}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="px-4 py-2 text-xs font-bold rounded-lg bg-[#1090ff] hover:bg-[#0c65d3] text-white transition-colors"
              >
                Download PDF
              </a>
            </div>
          </div>
        ))}
      </div>

      {previewPaper &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            onClick={closePreview}
            role="dialog"
            aria-modal="true"
            aria-labelledby="paper-preview-title"
          >
            <div
              className="w-full max-w-5xl h-[88vh] rounded-2xl bg-[#070b14] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-black/50">
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold text-[#2fe1ff] uppercase tracking-wider block">
                    {previewPaper.month}
                  </span>
                  <h3 id="paper-preview-title" className="text-sm sm:text-base font-bold text-white truncate">
                    {previewPaper.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewPaper.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-white transition-colors"
                  >
                    Open in New Tab
                  </a>
                  <a
                    href={previewPaper.file_url}
                    download
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-[#1090ff] hover:bg-[#0c65d3] text-white transition-colors"
                  >
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={closePreview}
                    aria-label="Close preview"
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white/5 hover:bg-rose-500/20 border border-white/15 hover:border-rose-400/40 text-white transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* PDF Preview Frame */}
              <div className="relative flex-1 min-h-0 w-full bg-[#0a0e1a]">
                {!isFrameLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-white/70 pointer-events-none">
                    Loading PDF preview...
                  </div>
                )}
                <iframe
                  key={previewPaper.id}
                  src={previewPaper.file_url}
                  title={previewPaper.title}
                  onLoad={() => setIsFrameLoaded(true)}
                  className="w-full h-full bg-white"
                />
              </div>

              {/* Mobile / Browser Fallback Footer */}
              <div className="px-5 py-2.5 border-t border-white/10 bg-black/60 text-xs text-white/60 flex items-center justify-between gap-3">
                <span>If the inline PDF preview does not load on your device, open it directly.</span>
                <a
                  href={previewPaper.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2fe1ff] font-semibold hover:underline shrink-0"
                >
                  Open PDF &rarr;
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
