"use client";

import { useState } from "react";

import { useDebounce } from "@/shared/hooks/use-debounce";

import { useProducts } from "../hooks/use-products";

import { ProductGrid } from "./product-grid";

const PAGE_SIZE = 20;

const categories = [
  { label: "All Categories", value: "" },
  { label: "Electronics", value: "electronics" },
  { label: "Fashion", value: "fashion" },
  { label: "Accessories", value: "accessories" },
];

interface ProductResultsProps {
  search: string;
  category: string;
}

export function ProductCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const debouncedSearch = useDebounce(search.trim(), 2000);

  const isDebouncing = search.trim() !== debouncedSearch;

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      {/* Heading */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold">Products</h1>

        <p className="text-sm text-gray-500">
          Browse and discover our products.
        </p>
      </div>

      {/* Search and Category Filter */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
          }}
          className="w-full rounded-lg border bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          aria-label="Filter products by category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
          }}
          className="w-full rounded-lg border bg-background px-4 py-3 sm:w-56"
        >
          {categories.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {/* Debouncing State */}
      {isDebouncing && (
        <p role="status" className="text-sm text-gray-500">
          Searching...
        </p>
      )}

      {/* Product Results */}
      <ProductResults
        key={JSON.stringify([debouncedSearch, category])}
        search={debouncedSearch}
        category={category}
      />
    </section>
  );
}

function ProductResults({ search, category }: ProductResultsProps) {
  const [page, setPage] = useState(1);

  const { data, isPending, isError, isFetching, refetch } = useProducts({
    search,
    category,
    page,
    limit: PAGE_SIZE,
  });

  // Loading State
  if (isPending) {
    return (
      <div role="status" className="py-16 text-center text-gray-500">
        Loading products...
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div role="alert" className="space-y-4 rounded-lg border p-8 text-center">
        <p className="text-red-500">Failed to load products.</p>

        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Empty State
  if (!data || data.products.length === 0) {
    return (
      <div className="space-y-2 rounded-lg border p-12 text-center">
        <h2 className="text-lg font-semibold">No products found</h2>

        <p className="text-sm text-gray-500">
          Try a different search or category.
        </p>
      </div>
    );
  }

  // Success State
  return (
    <div className="space-y-6">
      {/* Result Count */}
      <div className="flex items-center justify-between">
        <p aria-live="polite" className="text-sm text-gray-500">
          {data.total} products found
        </p>

        {isFetching && (
          <span role="status" className="text-sm text-gray-500">
            Updating...
          </span>
        )}
      </div>

      {/* Product Grid */}
      <ProductGrid products={data.products} />

      {/* Pagination */}
      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 py-6">
          <button
            type="button"
            disabled={page === 1 || isFetching}
            onClick={() => {
              setPage((previousPage) => Math.max(1, previousPage - 1));
            }}
            className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          <span className="text-sm">
            Page {page} of {data.totalPages}
          </span>

          <button
            type="button"
            disabled={page >= data.totalPages || isFetching}
            onClick={() => {
              setPage((previousPage) =>
                Math.min(data.totalPages, previousPage + 1),
              );
            }}
            className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
