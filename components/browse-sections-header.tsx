import styles from './browse-sections-header.module.css';

export function BrowseSectionsHeader() {
  return (
    <section className={`w-full relative ${styles.section}`}>
      <div className={styles.blur} />
      <div
        className="container mx-auto px-4 h-full flex flex-col items-center justify-center relative"
        style={{ zIndex: 2 }}
      >
        <h2 className={`text-center text-[36px] sm:text-[45px] lg:text-[55px] ${styles.title}`}>
          Browse By Sections
        </h2>
        <p
          className={`text-center max-w-2xl mt-4 text-[16px] sm:text-[19px] px-4 ${styles.description}`}
        >
          Explore key areas of primary care with clear, organised sections designed to help you find
          the information you need quickly.
        </p>
      </div>
    </section>
  );
}
