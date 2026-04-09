export function ArticleListSkeleton() {
  return (
    <div className="flex flex-col animate-pulse">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="py-6" style={{ borderBottom: '1px solid #E5E5E5' }}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div
                className="rounded"
                style={{
                  height: '20px',
                  width: `${70 + Math.random() * 20}%`,
                  backgroundColor: '#E5E5E5',
                  marginBottom: '8px',
                }}
              />
              <div
                className="rounded"
                style={{
                  height: '14px',
                  width: '40%',
                  backgroundColor: '#EEEEEE',
                }}
              />
            </div>
            <div
              className="rounded"
              style={{
                width: '24px',
                height: '24px',
                backgroundColor: '#E5E5E5',
              }}
            />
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
        <div
          key={i}
          className="animate-pulse rounded-[12px]"
          style={{
            width: '390px',
            maxWidth: '100%',
            height: '289px',
            backgroundColor: '#E5E5E5',
          }}
        />
      ))}
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div
      className="animate-pulse rounded-[12px]"
      style={{
        width: '100%',
        height: '400px',
        backgroundColor: '#E5E5E5',
      }}
    />
  );
}
