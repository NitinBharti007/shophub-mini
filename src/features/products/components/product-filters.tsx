import { useId } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

interface ProductFiltersProps {
  value: string;
  onChange: (value: string) => void;
}

const categories = [
  { label: "All categories", value: "" },
  { label: "Electronics", value: "electronics" },
  { label: "Fashion", value: "fashion" },
  { label: "Accessories", value: "accessories" },
];

export function ProductFilters({ value, onChange }: ProductFiltersProps) {
  const selectId = useId();

  return (
    <div className="min-w-0 space-y-2">
      <div className="relative flex min-h-12 items-center rounded-lg border bg-card transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
        <SlidersHorizontal
          size={18}
          strokeWidth={1.8}
          className="pointer-events-none absolute left-3 text-muted-foreground"
          aria-hidden="true"
        />

        <select
          id={selectId}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-12 w-full cursor-pointer appearance-none rounded-lg bg-transparent py-3 pl-10 pr-10 text-sm outline-none focus-visible:outline-none"
        >
          {categories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={17}
          className="pointer-events-none absolute right-3 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
