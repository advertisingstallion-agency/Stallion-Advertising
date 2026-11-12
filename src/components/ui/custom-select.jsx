import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export function CustomSelect({
  name,
  value,
  onChange,
  options,
  placeholder = "-- Select option",
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <input type="hidden" name={name} value={value} required />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-lg border border-white/20 bg-[#0f1311] px-4 py-3 text-left text-base text-white outline-none transition-colors hover:border-[#bafc0c] focus-visible:border-[#bafc0c] focus-visible:ring-1 focus-visible:ring-[#bafc0c]"
      >
        <span className="text-white">
          {selected?.label || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute z-30 mt-2 max-h-60 w-full overflow-auto rounded-lg border border-white/20 bg-[#141719] p-1 shadow-2xl"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={value === option.value}
              onClick={() => {
                onChange({ target: { name, value: option.value } });
                setOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm text-gray-300 transition hover:bg-[#65891c]/20 hover:text-white"
            >
              {option.label}
              {value === option.value && (
                <Check className="h-4 w-4 text-[#bafc0c]" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
