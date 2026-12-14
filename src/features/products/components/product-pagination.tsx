import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductPaginationProps {
  page: number;
  totalPages: number;
  disabled?: boolean;
  onPageChange: (page: number) => void;
}

export function ProductPagination({
  page,
  totalPages,
  disabled = false,
  onPageChange,
}: ProductPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const buttonClassName =
    "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border bg-card px-3 py-2 text-sm font-medium transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Product pagination"
      className="flex items-center justify-between gap-2 border-t pt-5"
    >
      <button
        type="button"
        disabled={disabled || page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={buttonClassName}
      >
        <ChevronLeft size={17} aria-hidden="true" />
        Previous
      </button>

      <span
        aria-live="polite"
        className="text-xs tabular-nums text-muted-foreground sm:text-sm"
      >
        Page {page} of {totalPages}
      </span>

      <button
        type="button"
        disabled={disabled || page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={buttonClassName}
      >
        Next
        <ChevronRight size={17} aria-hidden="true" />
      </button>
    </nav>
  );
}
