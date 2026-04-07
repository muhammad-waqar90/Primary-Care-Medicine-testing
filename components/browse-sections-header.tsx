export function BrowseSectionsHeader() {
  return (
    <section 
      className="w-full relative"
      style={{ height: '288px', background: '#FFFFFF' }}
    >
      {/* Blurred ellipse overlay - mimics Figma layer blur */}
      <div
        style={{
          position: 'absolute',
          top: '-120px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1400px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(200, 200, 220, 0.5) 0%, rgba(255,255,255,0) 70%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      {/* Additional soft gradient for smooth transition */}
      <div
        style={{
          position: 'absolute',
          top: '-60px',
          left: 0,
          right: 0,
          height: '120px',
          background: 'linear-gradient(to bottom, rgba(226, 232, 242, 0.6) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      <div className="container mx-auto px-4 h-full flex flex-col items-center justify-center relative" style={{ zIndex: 2 }}>
        <h2 
          className="text-center"
          style={{ 
            fontFamily: 'Agenda, Inter, sans-serif',
            fontSize: '55px',
            color: '#24076D',
            fontWeight: 400,
            lineHeight: 1.2,
          }}
        >
          Browse By Sections
        </h2>
        <p 
          className="text-center max-w-2xl mt-4"
          style={{ 
            fontFamily: 'Agenda, Inter, sans-serif',
            fontSize: '19px',
            color: '#13043F',
            fontWeight: 400,
            lineHeight: 1.5,
          }}
        >
          Explore key areas of primary care with clear, organised sections designed to
          help you find the information you need quickly.
        </p>
      </div>
    </section>
  );
}
