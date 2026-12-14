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
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Filter products by category"
      className="rounded-md border px-3 py-2 text-sm"
    >
      {categories.map((category) => (
        <option key={category.value} value={category.value}>
          {category.label}
        </option>
      ))}
    </select>
  );
}
