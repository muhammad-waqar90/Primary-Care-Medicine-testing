interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function getPageNumbers(currentPage: number, totalPages: number): number[] {
  const pages: number[] = [];
  const maxVisiblePages = 5;

  if (totalPages <= maxVisiblePages) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    let start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + maxVisiblePages - 1);

    if (end - start < maxVisiblePages - 1) {
      start = Math.max(1, end - maxVisiblePages + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
  }

  return pages;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className="flex flex-col sm:flex-row items-center justify-center"
      style={{
        marginTop: '48px',
        marginBottom: '48px',
        gap: '16px',
      }}
    >
      <button
        type="button"
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center justify-center gap-2"
        style={{
          width: '180px',
          height: '46px',
          backgroundColor: currentPage === 1 ? '#9CA3AF' : '#24076D',
          borderRadius: '100px',
          fontSize: '16px',
          color: '#FFFFFF',
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
        }}
      >
        <svg
          width="10"
          height="16"
          viewBox="0 0 10 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 2L2 8L8 14" />
        </svg>
        Previous Articles
      </button>

      {/* Mobile page indicator */}
      <span className="sm:hidden text-[14px]" style={{ color: '#13043F' }}>
        Page {currentPage} of {totalPages}
      </span>

      <div className="hidden sm:flex items-center" style={{ gap: '24px' }}>
        {getPageNumbers(currentPage, totalPages).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => goToPage(page)}
            style={{
              fontSize: '18px',
              fontWeight: page === currentPage ? 600 : 400,
              color: '#13043F',
              cursor: 'pointer',
            }}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center justify-center gap-2"
        style={{
          width: '180px',
          height: '46px',
          backgroundColor:
            currentPage === totalPages ? '#9CA3AF' : '#24076D',
          borderRadius: '100px',
          fontSize: '16px',
          color: '#FFFFFF',
          cursor:
            currentPage === totalPages ? 'not-allowed' : 'pointer',
        }}
      >
        Next Articles
        <svg
          width="10"
          height="16"
          viewBox="0 0 10 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 2L8 8L2 14" />
        </svg>
      </button>
    </div>
  );
}
