"use client";

import { useState } from "react";

import { CircleAlert, PackageSearch, RefreshCw, X } from "lucide-react";

import { useDebounce } from "@/shared/hooks/use-debounce";

import { useProducts } from "../hooks/use-products";

import { ProductFilters } from "./product-filters";
import { ProductGrid } from "./product-grid";
import { ProductGridSkeleton } from "./product-grid-skeleton";
import { ProductPagination } from "./product-pagination";
import { ProductSearch } from "./product-search";

const PAGE_SIZE = 20;

interface ProductResultsProps {
  search: string;
  category: string;
  onResetFilters: () => void;
}

export function ProductCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const debouncedSearch = useDebounce(search.trim(), 500);

  const isDebouncing = search.trim() !== debouncedSearch;

  const hasActiveFilters = Boolean(search || category);

  function resetFilters() {
    setSearch("");
    setCategory("");
  }

  return (
    <section className="space-y-6">
      {/* Page heading */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Products
        </h1>

        <p className="text-sm text-muted-foreground">
          Browse and discover our products.
        </p>
      </div>

      {/* Search and filters */}
      <div className="space-y-3 rounded-xl">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_240px]">
          <ProductSearch value={search} onChange={setSearch} />

          <ProductFilters value={category} onChange={setCategory} />
        </div>

        {hasActiveFilters && (
          <div className="flex justify-end border-t pt-3">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-primary hover:bg-accent"
            >
              <X size={15} aria-hidden="true" />
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Debouncing feedback */}
      {isDebouncing && (
        <p role="status" className="text-sm text-muted-foreground">
          Searching...
        </p>
      )}

      {/* Product results */}
      <ProductResults
        key={JSON.stringify([debouncedSearch, category])}
        search={debouncedSearch}
        category={category}
        onResetFilters={resetFilters}
      />
    </section>
  );
}

function ProductResults({
  search,
  category,
  onResetFilters,
}: ProductResultsProps) {
  const [page, setPage] = useState(1);

  const { data, isPending, isError, isFetching, refetch } = useProducts({
    search,
    category,
    page,
    limit: PAGE_SIZE,
  });

  // Loading state
  if (isPending) {
    return <ProductGridSkeleton />;
  }

  // Error state
  if (!data) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center gap-4 rounded-xl border bg-card px-5 py-14 text-center"
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-red-50 text-destructive">
          <CircleAlert size={28} strokeWidth={1.7} aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold">Unable to load products</h2>

          <p className="text-sm text-muted-foreground">
            Something went wrong. Please try again.
          </p>
        </div>

        <button
          type="button"
          disabled={isFetching}
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          <RefreshCw size={16} aria-hidden="true" />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Background refetch error */}
      {isError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-3 text-sm"
        >
          <span className="text-destructive">
            Could not refresh products. Showing previously loaded results.
          </span>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="font-medium text-primary hover:underline disabled:opacity-50"
          >
            Retry
          </button>
        </div>
      )}

      {/* Result header */}
      <div className="flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{data.total}</span>{" "}
          {data.total === 1 ? "product found" : "products found"}
        </p>

        {isFetching && (
          <span
            role="status"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground"
          >
            <RefreshCw
              size={14}
              className="motion-safe:animate-spin"
              aria-hidden="true"
            />
            Updating...
          </span>
        )}
      </div>

      {/* Empty or success state */}
      {data.products.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-xl border bg-card px-5 py-14 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <PackageSearch size={28} strokeWidth={1.7} aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold">No products found</h2>

            <p className="max-w-sm text-sm text-muted-foreground">
              Try a different search or choose another category.
            </p>
          </div>

          {(search || category) && (
            <button
              type="button"
              onClick={onResetFilters}
              className="rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <ProductGrid products={data.products} />
      )}

      {/* Pagination */}
      <ProductPagination
        page={page}
        totalPages={data.totalPages}
        disabled={isFetching}
        onPageChange={setPage}
      />
    </div>
  );
}
