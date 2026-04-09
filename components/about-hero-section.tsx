export function AboutHeroSection() {
  return (
    <section className="flex justify-center px-4 md:px-6">
      <div
        className="relative overflow-hidden w-full"
        style={{
          maxWidth: '1392px',
          borderRadius: '20px',
          backgroundImage: 'url(/images/about-hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-8 md:px-12 lg:px-16 py-10 sm:py-14 md:py-20">
          <div className="w-full md:w-2/3 lg:w-1/2">
            <h1
              className="font-normal tracking-tight mb-4 sm:mb-6 text-[36px] leading-[38px] sm:text-[50px] sm:leading-[52px] lg:text-[75px] lg:leading-[70px]"
              style={{ color: '#24076D' }}
            >
              About Us
            </h1>

            <p
              className="leading-relaxed font-normal text-[16px] sm:text-[19px]"
              style={{ color: '#13043F', maxWidth: '550px' }}
            >
              Born from first-hand clinical experience, Primary Care Medicine provides the trusted
              knowledge needed to empower today&apos;s healthcare workforce. We simplify learning,
              bridge resource gaps, and support every role across the system to help professionals
              grow, adapt, and deliver exceptional patient care now and into the future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
