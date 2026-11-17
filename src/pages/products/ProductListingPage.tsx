import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { ActiveFilters } from "../../types/product";
import { dummyProducts, type Product } from "../../store/data/product";
import dummyFilterSections from "../../store/data/filterData";
import FilterSidebar from "../../components/filters/FilterSidebar";
import ProductCard from "../../features/product/ProductCard";
import { useNavigate } from "react-router-dom";


const ProductListingPage: React.FC = () => {
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const navigation = useNavigate()
  const handleFilterChange = (
    sectionId: string,
    value: string,
    checked: boolean
  ) => {

    setActiveFilters((prev) => {
      const current = prev[sectionId] ?? [];
      const isRadio = dummyFilterSections.find((s) => s.id === sectionId)?.type === "radio";

      const next = isRadio
        ? (checked ? [value] : [])
        : checked
          ? [...current, value]
          : current.filter((v) => v !== value);

      return { ...prev, [sectionId]: next };
    });
  };
  

  const handlePriceChange = (sectionId: string, min: number, max: number) => {
    setActiveFilters((prev) => ({
      ...prev,
      [sectionId]: [`${min}-${max}`],
    }));
  };

  const handleClearAll = () => setActiveFilters({});

  const activeFilterCount = useMemo(
    () => Object.values(activeFilters).reduce((sum, v) => sum + v.length, 0),
    [activeFilters]
  );

  const filteredProducts: Product[] = useMemo(() => {
    const brandFilters = activeFilters.brand ?? [];
    if (brandFilters.length === 0) return dummyProducts;
    return dummyProducts.filter((p) =>
      brandFilters.some(
        (b) => p.brand.toLowerCase().replace(/\s+/g, "-") === b
      )
    );
  }, [activeFilters]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Mobile filter bar */}
      <div className="flex items-center justify-between mb-4 lg:hidden">
        <h1 className="text-lg font-semibold text-gray-900">
          T-shirts for Men
        </h1>
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center gap-1.5 text-sm font-medium border border-gray-300 rounded px-3 py-1.5"
        >
          <SlidersHorizontal size={14} />
          Filters
          {activeFilterCount > 0 && (
            <span className="bg-gray-900 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Desktop sidebar */}
        <div className="hidden lg:block w-75 shrink-0">
          <div className="sticky top-4 bg-white p-4">
            <FilterSidebar
              sections={dummyFilterSections}
              activeFilters={activeFilters}
              onChange={handleFilterChange}
              onPriceChange={handlePriceChange}
              onClearAll={handleClearAll}
            />
          </div>
        </div>

        {/* Product grid */}
        <div className="flex-1">
          <div className="hidden lg:flex items-center justify-between mb-4">
            <h1 className="text-lg font-semibold text-gray-900">
              T-shirts for Men{" "}
              <span className="text-sm font-normal text-gray-400">
                ({filteredProducts.length} items)
              </span>
            </h1>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 text-gray-400 text-sm">
              No products match the selected filters.
            </div>
          ) : (
            <div
              className="
                grid gap-4
                grid-cols-2
                sm:grid-cols-3
                xl:grid-cols-4
              "
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} onClick={() => navigation("/product-detail")} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-4/5 max-w-xs bg-white shadow-xl overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-semibold text-gray-900">
                Filters
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={18} />
              </button>
            </div>
            <FilterSidebar
              sections={dummyFilterSections}
              activeFilters={activeFilters}
              onChange={handleFilterChange}
              onPriceChange={handlePriceChange}
              onClearAll={handleClearAll}
            />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full mt-4 bg-gray-900 text-white text-sm font-medium rounded py-2"
            >
              Show {filteredProducts.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductListingPage;
