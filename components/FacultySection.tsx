// FacultySection: fixed section for the Faculty Sponsor (always shown, not part of the sliding carousel).
// TO EDIT: change the FACULTY array below. Add more people by adding more objects.

interface FacultyMember {
  name: string;
  role: string;
  quote: string;
  imageUrl: string;
  objectPosition?: string;
}

const FACULTY: FacultyMember[] = [
  {
    name: 'Ritu Gulia',
    role: 'FACULTY SPONSOR',
    quote:
      'Officially the Faculty Sponsor. Unofficially, the friend who believes in us a little more than we believe in ourselves.',
    imageUrl: '/Ritu_Gulia.jpeg', // IMAGE LOCATION: faculty portrait in /public
    objectPosition: 'center 20%',
  },
];

export default function FacultySection() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <p className="section-kicker">GUIDING OUR CHAPTER</p>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-wider">Faculty Sponsor</h2>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {FACULTY.map((f) => (
          <div
            key={f.name}
            className="relative w-full max-w-3xl rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#141e37]/90 to-[#050812]/95 shadow-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8"
          >
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#1090ff]/20 blur-[80px] pointer-events-none"></div>

            <div className="relative shrink-0 w-52 h-64 rounded-2xl overflow-hidden border-2 border-[#1090ff]/40 shadow-[0_0_30px_rgba(16,144,255,0.2)]">
              <img
                src={f.imageUrl}
                alt={`${f.name} - ${f.role}`}
                className="w-full h-full object-cover"
                style={{ objectPosition: f.objectPosition || 'center' }}
              />
            </div>

            <div className="relative space-y-3 text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">{f.name}</h3>
              <span className="text-xs font-bold tracking-widest text-[#2fe1ff] uppercase block">{f.role}</span>
              <blockquote className="text-sm md:text-base text-white/80 italic leading-relaxed pt-4 border-t border-white/10">
                &ldquo;{f.quote}&rdquo;
              </blockquote>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
