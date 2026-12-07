import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, Award, Users, Compass, Eye, ArrowRight, HeartHandshake } from 'lucide-react';
import { WordReveal } from '../utils/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AboutViewProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (venue?: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onOpenInquiry }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // ── Word Reveal animations ──
      const wordReveals = gsap.utils.toArray<HTMLElement>('.word-reveal');
      wordReveals.forEach((el) => {
        const inners = el.querySelectorAll('.word-reveal-inner');
        if (!inners.length) return;
        gsap.fromTo(
          inners,
          { y: '100%' },
          {
            y: '0%',
            duration: 1,
            ease: 'power4.out',
            stagger: 0.06,
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      gsap.fromTo(
        '.masthead-element',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
        }
      );

      gsap.utils.toArray<HTMLElement>('.about-fade-up, .gsap-fade-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.gsap-scale-in').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.gsap-stagger').forEach((group) => {
        gsap.fromTo(
          group.children,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-[#FAF7F2] text-[#2A1C16] overflow-x-clip">
      {/* ── 1. Editorial Masthead ── */}
      <section className="w-full pt-10 pb-14 sm:pt-16 sm:pb-20 xl:pt-20 xl:pb-24 border-b border-[#C5A880]/30">
        <div className="px-4 sm:px-8 xl:px-12 max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1680px] mx-auto">
          <div className="max-w-4xl space-y-5 xl:space-y-6">
            <div className="masthead-element inline-flex items-center gap-2 text-xs xl:text-sm font-mono text-[#721B24] tracking-[0.25em] uppercase font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#721B24]" />
              <span>OUR HERITAGE • ASOPALAV GREENS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-light text-[#2A1C16] leading-[1.06] tracking-tight">
              <WordReveal text="Four Decades of Trust," />{' '}
              <span className="italic font-normal text-[#721B24]"><WordReveal text="Crafted Celebrations" /></span>
            </h1>

            <p className="masthead-element text-sm sm:text-base xl:text-lg text-[#5C3D2E] font-sans font-light leading-relaxed max-w-2xl">
              Rooted in a 40+ year legacy of excellence and hospitality, Asopalav Greens brings together timeless architectural grandeur, bespoke decor, and heartfelt service in the heart of Vadodara.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. Key Milestones Strip ── */}
      <section className="w-full bg-[#F3EDE2] py-10 sm:py-14 border-b border-[#C5A880]/30">
        <div className="px-4 sm:px-8 xl:px-12 max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1680px] mx-auto">
          <div className="gsap-stagger grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 xl:gap-8">
            <div className="p-5 sm:p-6 xl:p-8 rounded-2xl bg-[#FAF7F2] border border-[#C5A880]/40 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#721B24]/10 text-[#721B24] flex items-center justify-center flex-none">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl xl:text-4xl font-serif font-normal text-[#721B24]">
                  40+ Years
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#5C3D2E] mt-1">
                  Established Firm Legacy
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 xl:p-8 rounded-2xl bg-[#FAF7F2] border border-[#C5A880]/40 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#721B24]/10 text-[#721B24] flex items-center justify-center flex-none">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl xl:text-4xl font-serif font-normal text-[#721B24]">
                  10,000+
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#5C3D2E] mt-1">
                  Clients Served With Pride
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 xl:p-8 rounded-2xl bg-[#FAF7F2] border border-[#C5A880]/40 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#721B24]/10 text-[#721B24] flex items-center justify-center flex-none">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl xl:text-4xl font-serif font-normal text-[#721B24]">
                  Premium Decor
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#5C3D2E] mt-1">
                  Bespoke Service in Vadodara
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Founder's Dream & Leadership Legacy ── */}
      <section className="w-full py-16 sm:py-24 xl:py-28 bg-[#FAF7F2] border-b border-[#C5A880]/30">
        <div className="px-4 sm:px-8 xl:px-12 max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1680px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 about-fade-up space-y-6">
              <div className="inline-flex items-center gap-2 text-xs xl:text-sm font-mono text-[#721B24] tracking-[0.25em] uppercase font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#721B24]" />
                <span>THE STORY &amp; LEADERSHIP</span>
              </div>

              <h2 className="text-2xl sm:text-4xl xl:text-5xl font-serif font-light text-[#2A1C16] leading-tight">
                <WordReveal text="A Vision Born of" />{' '}
                <span className="italic font-normal text-[#721B24]"><WordReveal text="Late Shree Ashit N. Parikh" /></span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base xl:text-lg text-[#5C3D2E] font-sans font-light leading-relaxed">
                <p>
                  Standing on the foundation of a <strong className="font-semibold text-[#2A1C16]">40+ year-old firm</strong>, Asopalav Greens is the realization of a cherished dream envisioned by <strong className="font-semibold text-[#2A1C16]">Late Shree Ashit N. Parikh (Ashit Sir)</strong> — to create a landmark celebration estate in Vadodara where families could host life&apos;s most treasured moments with dignity, warmth, and timeless elegance.
                </p>
                <p>
                  That dream was brought to life and completed with dedication by <strong className="font-semibold text-[#2A1C16]">Dhirya Sir</strong> and <strong className="font-semibold text-[#2A1C16]">Tejas Sir</strong>, who carried forward his values of uncompromising quality, meticulous planning, and genuine hospitality.
                </p>
                <p>
                  With the experience of serving <strong className="font-semibold text-[#2A1C16]">10,000+ clients</strong> over four decades, our team understands every nuance of grand weddings, social milestones, and corporate gatherings.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 gsap-scale-in">
              <div className="p-5 sm:p-10 xl:p-12 rounded-3xl bg-[#2A1C16] text-[#FAF7F2] border border-[#C5A880]/40 shadow-xl space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D4AF37] tracking-[0.25em] uppercase">
                  <HeartHandshake className="w-4 h-4" />
                  <span>FROM ONE GENERATION TO THE NEXT</span>
                </div>

                <blockquote className="text-xl sm:text-2xl xl:text-3xl font-serif font-light italic leading-relaxed text-[#FAF7F2]">
                  &ldquo;Every celebration is a family&apos;s proudest story. Our promise is to honor that trust with spaces, decor, and hospitality that remain unforgettable.&rdquo;
                </blockquote>

                <div className="pt-4 border-t border-[#C5A880]/25 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono uppercase tracking-wider">
                  <div>
                    <div className="text-[#D4AF37]">FOUNDED BY</div>
                    <div className="text-[#FAF7F2] mt-1 font-sans text-sm normal-case font-medium">
                      Late Shree Ashit N. Parikh
                    </div>
                  </div>
                  <div>
                    <div className="text-[#D4AF37]">COMPLETED &amp; LED BY</div>
                    <div className="text-[#FAF7F2] mt-1 font-sans text-sm normal-case font-medium">
                      Dhirya Sir &amp; Tejas Sir
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Mission & Vision ── */}
      <section className="w-full py-16 sm:py-24 xl:py-28 bg-[#F3EDE2] border-b border-[#C5A880]/30">
        <div className="px-4 sm:px-8 xl:px-12 max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1680px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <div className="about-fade-up inline-flex items-center gap-2 text-xs xl:text-sm font-mono text-[#721B24] tracking-[0.25em] uppercase font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#721B24]" />
              <span>PURPOSE &amp; DIRECTION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl xl:text-6xl font-serif font-light text-[#2A1C16]">
              <WordReveal text="Mission &" />{' '}
              <span className="italic font-normal text-[#721B24]"><WordReveal text="Vision" /></span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 xl:gap-10">
            <div className="gsap-scale-in p-5 sm:p-9 xl:p-11 rounded-3xl bg-[#FAF7F2] border border-[#C5A880]/40 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#721B24] text-[#FAF7F2] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono text-[#721B24] tracking-[0.2em] uppercase font-semibold">
                OUR MISSION
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-light text-[#2A1C16]">
                Effortless Grandeur for Every Host
              </h3>
              <p className="text-sm sm:text-base text-[#5C3D2E] font-sans font-light leading-relaxed">
                To deliver seamless, memorable celebrations by pairing expansive pillarless indoor and lush open-air venues with Vadodara&apos;s finest premium decor services, thoughtful guest amenities, and attentive hospitality—so every host can celebrate stress-free.
              </p>
            </div>

            <div className="gsap-scale-in p-5 sm:p-9 xl:p-11 rounded-3xl bg-[#FAF7F2] border border-[#C5A880]/40 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#2A1C16] text-[#D4AF37] flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono text-[#721B24] tracking-[0.2em] uppercase font-semibold">
                OUR VISION
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-light text-[#2A1C16]">
                Vadodara&apos;s Most Trusted Celebration Landmark
              </h3>
              <p className="text-sm sm:text-base text-[#5C3D2E] font-sans font-light leading-relaxed">
                To honor the 40+ year legacy of our firm by continuously setting the benchmark for luxury weddings, bespoke decor, and warm service—remaining the first choice for generations of families and corporate hosts across Gujarat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Premium Decor & Call to Action ── */}
      <section className="w-full py-16 sm:py-24 xl:py-28 bg-[#FAF7F2]">
        <div className="px-4 sm:px-8 xl:px-12 max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1680px] mx-auto">
          <div className="gsap-scale-in rounded-3xl bg-[#F3EDE2] border border-[#C5A880]/40 p-5 sm:p-12 xl:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-sm">
            <div className="max-w-2xl space-y-4">
              <div className="text-xs font-mono text-[#721B24] tracking-[0.25em] uppercase font-semibold">
                PREMIUM DECOR SERVICE IN VADODARA
              </div>
              <h2 className="text-2xl sm:text-4xl xl:text-5xl font-serif font-light text-[#2A1C16] leading-tight">
                <WordReveal text="Bespoke Themes, Floral Artistry &" />{' '}
                <span className="italic font-normal text-[#721B24]"><WordReveal text="Architectural Lighting" /></span>
              </h2>
              <p className="text-sm sm:text-base text-[#5C3D2E] font-sans font-light leading-relaxed">
                Beyond our signature venues, we bring decades of decor mastery to transform every mandap, sangeet stage, and reception promenade into a bespoke visual experience tailored to your celebration.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full lg:w-auto shrink-0">
              <button
                onClick={() => onNavigate('/venues')}
                className="px-6 py-3.5 rounded-full bg-[#2A1C16] hover:bg-[#721B24] text-[#FAF7F2] text-xs uppercase tracking-widest font-medium transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Explore Our Spaces</span>
                <ArrowRight className="w-4 h-4 text-[#C5A880]" />
              </button>
              <button
                onClick={() => onOpenInquiry()}
                className="px-6 py-3.5 rounded-full border border-[#721B24] text-[#721B24] hover:bg-[#721B24] hover:text-[#FAF7F2] text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer text-center"
              >
                Inquire Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
