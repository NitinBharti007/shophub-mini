interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProductSearch({ value, onChange }: ProductSearchProps) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search products..."
      aria-label="Search products"
      className="w-full rounded-md border px-3 py-2 text-sm"
    />
  );
}
