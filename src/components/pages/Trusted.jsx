import React, { useEffect, useRef } from 'react';

const colors = {
  50: '#f8f7f5',
  100: '#e6e1d7',
  200: '#c8b4a0',
  500: '#6b5545',
  600: '#544237',
  700: '#3c4237',
  800: '#2a2e26',
  900: '#1a1d18',
};

const companies = [
  { name: 'Company A', logo: '/Som.png' },
  { name: 'Company B', logo: '/logos/companyB.png' },
  { name: 'Company C', logo: '/logos/companyC.png' },
  { name: 'Company D', logo: '/logos/companyD.png' },
  { name: 'Company E', logo: '/logos/companyE.png' },
  { name: 'Company F', logo: '/logos/companyF.png' },
];

export default function Trusted() {
  const gradientRef = useRef(null);

  useEffect(() => {
    const gradient = gradientRef.current;
    function onMouseMove(e) {
      if (gradient) {
        gradient.style.left = e.clientX - 192 + 'px';
        gradient.style.top = e.clientY - 192 + 'px';
        gradient.style.opacity = '1';
      }
    }
    function onMouseLeave() {
      if (gradient) gradient.style.opacity = '0';
    }
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    let scrolled = false;
    function onScroll() {
      if (!scrolled) {
        scrolled = true;
        document.querySelectorAll('.floating-element').forEach((el, index) => {
          setTimeout(() => {
            el.style.animationPlayState = 'running';
          }, index * 200);
        });
      }
    }
    window.addEventListener('scroll', onScroll);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#1a1d18] via-black to-[#2a2e26] text-[#e6e1d7] font-sans py-16 md:py-20">
      {/* Grid Background */}
      <svg className="absolute inset-0 h-full w-full -z-10 opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-trusted" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(200,180,160,0.08)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-trusted)" />
      </svg>

      {/* Floating elements */}
      {['top-10 left-1/4', 'top-1/3 right-1/5', 'bottom-1/4 left-1/6', 'bottom-1/5 right-1/4'].map((pos, i) => (
        <div key={i} className={`floating-element absolute ${pos} h-2 w-2 rounded-full bg-[#c8b4a0] opacity-20 animate-pulse`} />
      ))}

      {/* Mouse-follow gradient */}
      <div
        ref={gradientRef}
        className="pointer-events-none fixed h-64 w-64 rounded-full opacity-0 blur-3xl transition-all duration-500 ease-out"
        style={{ background: `radial-gradient(circle, ${colors[500]}0D 0%, transparent 100%)` }}
      />

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold md:text-4xl mb-2" style={{ color: colors[50] }}>
            Trusted Partners
          </h2>
          <p className="text-[#c8b4a0] text-base md:text-lg">
            Companies we proudly work with
          </p>
        </div>

        {/* Company logos grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {companies.map((company, i) => (
            <div
              key={i}
              className="group relative flex h-28 w-52 items-center justify-center overflow-hidden rounded-xl bg-transparent border border-[#544237]/30 shadow hover:shadow-lg transition"
            >
              {company.logo ? (
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
