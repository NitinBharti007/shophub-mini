import { useId, useRef } from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";

interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProductSearch({ value, onChange }: ProductSearchProps) {
  const inputId = useId();

  const inputRef = useRef<HTMLInputElement>(null);

  function handleClear() {
    onChange("");
    inputRef.current?.focus();
  }

  return (
    <div className="min-w-0 space-y-2">
      <div className="flex min-h-12 items-center gap-3 rounded-lg border bg-card px-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
        <Search
          size={19}
          strokeWidth={1.8}
          className="shrink-0 text-muted-foreground"
          aria-hidden="true"
        />

        <Input
          ref={inputRef}
          id={inputId}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search products..."
          className="h-auto flex-1 border-0 bg-transparent px-0 py-3 focus-visible:ring-0 [&::-webkit-search-cancel-button]:hidden"
        />

        {value && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Clear search"
            onClick={handleClear}
            className="size-8 text-muted-foreground"
          >
            <X size={17} aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
