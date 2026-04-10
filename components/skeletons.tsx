import styles from './skeletons.module.css';

export function ArticleListSkeleton() {
  return (
    <div className="flex flex-col animate-pulse">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={`py-6 ${styles.articleRow}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className={styles.lineShort} style={{ width: `${70 + Math.random() * 20}%` }} />
              <div className={styles.lineThin} style={{ width: '40%' }} />
            </div>
            <div className={styles.togglePlaceholder} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CategoryCardsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`animate-pulse rounded-[12px] ${styles.card}`} />
      ))}
    </div>
  );
}

export function SidebarSkeleton() {
  return <div className={`animate-pulse rounded-[12px] ${styles.sidebar}`} />;
}
