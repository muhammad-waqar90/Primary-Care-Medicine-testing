export function AboutHeroSection() {
  return (
    <section className="flex justify-center px-4 md:px-6">
      <div 
        className="relative overflow-hidden w-full"
        style={{
          maxWidth: '1392px',
          height: '464px',
          borderRadius: '20px',
          backgroundImage: 'url(/images/about-hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Content overlay - positioned on left side */}
        <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-12 lg:px-16">
          <div className="w-full md:w-1/2">
            {/* Heading - 75px, line-height 70px, color #24076D */}
            <h1 
              className="font-normal tracking-tight mb-6"
              style={{
                fontSize: '75px',
                lineHeight: '70px',
                color: '#24076D',
                fontFamily: 'Inter, system-ui, sans-serif',
              }}
            >
              About Us
            </h1>

            {/* Body text - 19px, color #13043F */}
            <p 
              className="leading-relaxed font-normal"
              style={{
                fontSize: '19px',
                color: '#13043F',
                fontFamily: 'Inter, system-ui, sans-serif',
                maxWidth: '550px',
              }}
            >
              Born from first-hand clinical experience, Primary Care Medicine provides the trusted knowledge needed to empower today&apos;s healthcare workforce. We simplify learning, bridge resource gaps, and support every role across the system to help professionals grow, adapt, and deliver exceptional patient care now and into the future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
