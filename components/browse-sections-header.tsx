export function BrowseSectionsHeader() {
  return (
    <section 
      className="w-full bg-white"
      style={{ height: '288px' }}
    >
      <div className="container mx-auto px-4 h-full flex flex-col items-center justify-center">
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
