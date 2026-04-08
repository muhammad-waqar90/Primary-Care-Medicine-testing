export function BrowseSectionsHeader() {
  return (
    <section 
      className="w-full relative"
      style={{ height: '288px', background: '#FFFFFF' }}
    >
      {/* Blurred ellipse overlay */}
      <div
        style={{
          position: 'absolute',
          top: '-80px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1400px',
          height: '280px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(180, 185, 210, 0.85) 0%, rgba(200, 205, 225, 0.5) 40%, rgba(255,255,255,0) 70%)',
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
