'use client';

// TeamSlider component: Interactive slide-show presenting chapter leadership (Chairperson, Vice Chairperson, Leads).
// Features diagonal accent slice background, slide transitions, leader quotes, and photo cards matching the video.

import { useEffect, useState } from 'react';

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  quote: string;
  // IMAGE LOCATION: Change imageUrl to update the leader's photograph
  imageUrl: string;
  objectPosition?: string;
  imageScale?: number;
  linkedin?: string;
  email?: string;
}

const LEADERS: LeaderProfile[] = [
  {
    id: 'leader-1',
    name: 'Ishan Jain',
    role: 'CHAIRPERSON',
    quote: "I’m not saying I run the chapter… I’m just saying things happen when I’m around.",
    // IMAGE LOCATION: Replace this photo URL with the Chairperson portrait
    imageUrl: '/ISHAN.jpeg',
    linkedin: 'https://www.linkedin.com/in/ishanjain1901/',
    email: 'mailto:ishan19012005@gmail.com',
  },
  {
    id: 'leader-2',
    name: 'Dev Verma',
    role: 'VICE CHAIRPERSON',
    quote: "Keeping the chapter organized, one last-minute plan at a time.",
    // IMAGE LOCATION: Replace this photo URL with the Vice Chairperson portrait
    imageUrl: '/Dev.png',
    objectPosition: '25% 50%',
    linkedin: 'https://www.linkedin.com/in/dev-verma-9b5510324?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    email: 'mailto:Dev.Sterling@outlook.com',
  },
  {
    id: 'leader-3',
    name: 'Chhavi Verma',
    role: 'SECRETARY',
    quote: "Demystifying tech and creating space for everyone to build real projects.",
    // IMAGE LOCATION: Replace this photo URL with the Tech Lead portrait
    imageUrl: '/Chhavi.png',
    linkedin: 'https://www.linkedin.com/in/chhaviverma0001/',
    email: 'mailto:chhavi.verma0001@gmail.com',
  },
  {
    id: 'leader-4',
    name: 'Kavya Dev',
    role: 'TREASURER',
    quote: "Keeping the team happy, the vibes positive, & the treasury? somewhere under control",
    // IMAGE LOCATION: Replace this photo URL with the Vice Chairperson portrait
    imageUrl: '/Kavya Dev.png',
    linkedin: 'https://www.linkedin.com/in/kavyaa-dev-9baa46183?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    email: 'mailto:kavyadev2005@gmail.com',
  },
  {
    id: 'leader-5',
    name: 'Krutica Chauhaan',
    role: 'WEBMASTER',
    quote: "Not just the one behind the website, but the one behind its standards.",
    // IMAGE LOCATION: Replace this photo URL with the Vice Chairperson portrait
    imageUrl: '/KRUTICA.png',
    linkedin: 'https://www.linkedin.com/in/krutica-chauhaan-1ba5b5377?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    email: 'mailto:kruticachauhaan1304@gmail.com',
  },
];

export default function TeamSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance every 5 seconds. The timer restarts after any manual click (index changes)
  // and pauses while the mouse is over the card.
  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev === LEADERS.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex, isPaused]);

  const currentLeader = LEADERS[currentIndex];
  const rawLinkedin = currentLeader.linkedin?.trim();
  const linkedinHref = rawLinkedin && rawLinkedin !== '#' ? rawLinkedin : undefined;
  const rawEmail = currentLeader.email?.trim();
  const emailAddress = rawEmail?.replace(/^mailto:/i, '').trim();
  const emailHref = emailAddress ? `mailto:${emailAddress}` : undefined;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? LEADERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === LEADERS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="team-diagonal-card relative z-0 min-h-[460px] p-8 md:p-12 flex flex-col justify-between my-8 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
      {/* Grid Pattern Background - sent to bottom-most layer */}
      <div className="absolute inset-0 -z-20 opacity-10 bg-[radial-gradient(#1090ff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      {/* Diagonal Accent Background Slice */}
      <div className="team-diagonal-accent hidden md:block -z-10 pointer-events-none"></div>

      {/* Slide Content Layout */}
      <div key={currentLeader.id} className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-[teamFade_0.6s_ease-out]">

        {/* Left Info Column */}
        <div className="md:col-span-7 space-y-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
              {currentLeader.name}
            </h2>
            <span className="text-xs font-bold tracking-widest text-[#2fe1ff] uppercase mt-1 block">
              {currentLeader.role}
            </span>
          </div>

          <blockquote className="text-sm md:text-base text-white/80 italic leading-relaxed max-w-lg pt-4 border-t border-white/10">
            "{currentLeader.quote}"
          </blockquote>

          {/* Social icons */}
          {(linkedinHref || emailHref) && (
            <div className="flex items-center gap-3 pt-3 text-sm">
              {linkedinHref && (
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-full bg-[#1090ff]/10 border border-[#1090ff]/30 text-[#1090ff] font-semibold hover:bg-[#1090ff] hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {emailHref && (
                <a
                  href={emailHref}
                  className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 font-semibold hover:bg-white hover:text-black transition-colors"
                >
                  Email
                </a>
              )}
            </div>
          )}
        </div>

        {/* Right Photo Column */}
        <div className="md:col-span-5 relative flex justify-center md:justify-end">
          <div className="relative w-64 h-80 rounded-2xl overflow-hidden border-2 border-[#1090ff]/30 shadow-[0_0_30px_rgba(16,144,255,0.15)]">
            {/* Leader Image */}
            {/* IMAGE LOCATION: Replace currentLeader.imageUrl for leader profile photo */}
            <img
              src={currentLeader.imageUrl}
              alt={currentLeader.name}
              className="w-full h-full object-cover"
              style={{ objectPosition: currentLeader.objectPosition || 'center' }}
            />
          </div>
        </div>

      </div>

      {/* Navigation Buttons (Prev / Next Arrows) */}
      <div className="relative z-10 flex items-center gap-3 mt-6 pt-4 border-t border-white/10">
        <button
          onClick={handlePrev}
          aria-label="Previous leader slide"
          className="px-4 py-2 rounded-lg bg-black/80 border border-white/20 hover:bg-[#1090ff] text-white text-sm font-bold transition-colors cursor-pointer"
        >
          &larr;
        </button>
        <button
          onClick={handleNext}
          aria-label="Next leader slide"
          className="px-4 py-2 rounded-lg bg-black/80 border border-white/20 hover:bg-[#1090ff] text-white text-sm font-bold transition-colors cursor-pointer"
        >
          &rarr;
        </button>
        <span className="text-xs text-white/50 ml-2">
          {currentIndex + 1} of {LEADERS.length}
        </span>
        <div className="ml-auto flex items-center gap-2">
          {LEADERS.map((leader, i) => (
            <button
              key={leader.id}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Show ${leader.name}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${i === currentIndex ? 'w-6 bg-[#1090ff]' : 'w-2 bg-white/30 hover:bg-white/60'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
