import { Search } from 'lucide-react';
import React, { useMemo, useState } from 'react'
import { ACCENT, type FilterSection, type FilterSidebarProps } from '../../types/product';


/* ---------------- Price range (dual handle slider) ---------------- */

const PriceRange: React.FC<{
  min: number;
  max: number;
  step: number;
  currencySymbol: string;
  initialMin?: number;
  initialMax?: number;
  onCommit: (min: number, max: number) => void;
}> = ({ min, max, step, currencySymbol, initialMin, initialMax, onCommit }) => {
  const [lo, setLo] = useState(initialMin ?? min);
  const [hi, setHi] = useState(initialMax ?? max);

  const loPercent = ((lo - min) / (max - min)) * 100;
  const hiPercent = ((hi - min) / (max - min)) * 100;

  return (
    <div className="pt-2 pb-1">
      <div className="relative h-1 rounded-full bg-gray-200 mt-4">
        <div
          className="absolute h-1 rounded-full"
          style={{
            left: `${loPercent}%`,
            right: `${100 - hiPercent}%`,
            backgroundColor: ACCENT,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          onChange={(e) => setLo(Math.min(Number(e.target.value), hi - step))}
          onMouseUp={() => onCommit(lo, hi)}
          onTouchEnd={() => onCommit(lo, hi)}
          className="range-thumb absolute w-full top-1/2 -translate-y-1/2 appearance-none bg-transparent pointer-events-none"
          style={{ accentColor: ACCENT }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          onChange={(e) => setHi(Math.max(Number(e.target.value), lo + step))}
          onMouseUp={() => onCommit(lo, hi)}
          onTouchEnd={() => onCommit(lo, hi)}
          className="range-thumb absolute w-full top-1/2 -translate-y-1/2 appearance-none bg-transparent pointer-events-none"
          style={{ accentColor: ACCENT }}
        />
      </div>
      <div className="flex items-center justify-between mt-3 text-xs text-gray-600">
        <span>
          {currencySymbol}
          {lo.toLocaleString()}
        </span>
        <span>
          {currencySymbol}
          {hi.toLocaleString()}
          {hi === max ? "+" : ""}
        </span>
      </div>

      {/* thumb styling scoped via a plain <style> tag (Tailwind can't target ::-webkit-slider-thumb via classes) */}
      <style>{`
        .range-thumb::-webkit-slider-thumb {
          pointer-events: auto;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 9999px;
          background: white;
          border: 2px solid ${ACCENT};
          box-shadow: 0 0 0 1px rgba(0,0,0,0.05);
          cursor: pointer;
        }
        .range-thumb::-moz-range-thumb {
          pointer-events: auto;
          width: 14px;
          height: 14px;
          border-radius: 9999px;
          background: white;
          border: 2px solid ${ACCENT};
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};


/* ---------------- Individual filter section ---------------- */

const FilterSectionBlock: React.FC<{
  section: FilterSection;
  activeValues: string[];
  onChange: (value: string, checked: boolean) => void;
  onPriceChange?: (min: number, max: number) => void;
}> = ({ section, activeValues, onChange, onPriceChange }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const visibleCount = section.visibleCount ?? 8;

  const filteredOptions = useMemo(() => {
    if (!section.options) return [];
    if (!query.trim()) return section.options;
   
    return section.options.filter((o) =>
      o.label.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [section.options, query]);
  const shownOptions =
    expanded || query ? filteredOptions : filteredOptions.slice(0, visibleCount);
  const remaining = filteredOptions.length - shownOptions.length;
  
  return (
    <div className="border-b border-gray-200 py-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold tracking-wide text-gray-900">
          {section.title.toUpperCase()}
        </h3>
        {section.searchable && (
          <button
            type="button"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label={`Search ${section.title}`}
            className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200"
          >
            <Search size={12} className="text-gray-600" />
          </button>
        )}
      </div>

      {section.searchable && searchOpen && (
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${section.title}`}
          autoFocus
          className="mt-3 w-full border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-gray-500"
        />
      )}

      {section.type === "price" ? (
        <PriceRange
          min={section.min ?? 0}
          max={section.max ?? 5000}
          step={section.step ?? 100}
          currencySymbol={section.currencySymbol ?? "₹"}
          onCommit={(lo, hi) => onPriceChange?.(lo, hi)}
        />
      ) : (
        <div className="mt-3 space-y-3">
          {shownOptions.map((option) => {
            const checked = activeValues.includes(option.value);
            const isRadio = section.type === "radio";

            return (
              <label
                key={option.value}
                className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer"
              >
                {section.type === "color" ? (
                  <span className="relative flex items-center justify-center">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => onChange(option.value, e.target.checked)}
                      className="peer sr-only"
                    />
                    <span
                      className="w-4 h-4 rounded-full border border-gray-300 peer-checked:ring-2 peer-checked:ring-offset-1"
                      style={{
                        backgroundColor: option.color ?? "#e5e7eb",
                        // @ts-expect-error -- CSS var for ring color via inline style
                        "--tw-ring-color": ACCENT,
                      }}
                    />
                  </span>
                ) : (
                  <input
                    type={isRadio ? "radio" : "checkbox"}
                    name={section.id}
                    checked={checked}
                    onChange={(e) => onChange(option.value, e.target.checked)}
                    className="w-4 h-4 shrink-0"
                    style={{ accentColor: ACCENT }}
                  />
                )}
                <span className="flex-1">{option.label}</span>
                {option.count !== undefined && (
                  <span className="text-gray-400 text-xs">
                    ({option.count})
                  </span>
                )}
              </label>
            );
          })}

          {!query && remaining > 0 && !expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="text-sm font-medium"
              style={{ color: ACCENT }}
            >
              + {remaining} more
            </button>
          )}
          {expanded && filteredOptions.length > visibleCount && (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="text-sm font-medium"
              style={{ color: ACCENT }}
            >
              Show less
            </button>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------------- Sidebar shell ---------------- */

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  sections,
  activeFilters,
  onChange,
  onPriceChange,
  onClearAll,
}) => {
  const hasActiveFilters = Object.values(activeFilters).some(
    (v) => v.length > 0
  );

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between pb-3">
        <h2 className="text-sm font-bold tracking-wide text-gray-900">
          FILTERS
        </h2>
        {hasActiveFilters && onClearAll && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-bold tracking-wide"
            style={{ color: ACCENT }}
          >
            CLEAR ALL
          </button>
        )}
      </div>

      {sections.map((section) => (
        <FilterSectionBlock
          key={section.id}
          section={section}
          activeValues={activeFilters[section.id] ?? []}
          onChange={(value, checked) => onChange(section.id, value, checked)}
          onPriceChange={
            onPriceChange
              ? (min, max) => onPriceChange(section.id, min, max)
              : undefined
          }
        />
      ))}
    </aside>
  );
};

export default FilterSidebar
