import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories, type Product } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { useShop } from "@/lib/shop-store";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
  wishlist: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/products")({
  validateSearch: zodValidator(searchSchema),
  component: ProductsPage,
  head: () => ({
    meta: [
      { title: "Shop All — Youtique by Nandhu" },
      {
        name: "description",
        content:
          "Browse our full collection of sarees, salwar sets, dress materials and bedsheets.",
      },
    ],
  }),
});

const allColors = Array.from(new Set(products.flatMap((p) => p.colors)));

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { wishlist } = useShop();

  const [query, setQuery] = useState(search.q);
  const [priceMax, setPriceMax] = useState(10000);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = search.category;
  const showWishlist = search.wishlist === "1";

  const filtered = useMemo(() => {
    let list: Product[] = products;
    if (showWishlist) list = list.filter((p) => wishlist.includes(p.id));
    if (category) list = list.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q),
      );
    }
    list = list.filter((p) => p.price <= priceMax);
    if (selectedColors.length)
      list = list.filter((p) => p.colors.some((c) => selectedColors.includes(c)));
    if (inStockOnly) list = list.filter((p) => p.inStock);

    switch (sortBy) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "popular":
        list = [...list].sort((a, b) => b.reviews - a.reviews);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
    }
    return list;
  }, [category, query, priceMax, selectedColors, inStockOnly, sortBy, showWishlist, wishlist]);

  const setCategoryFilter = (c: string) => {
    navigate({
      search: (prev: z.infer<typeof searchSchema>) => ({
        ...prev,
        category: c === prev.category ? "" : c,
      }),
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="mb-8">
        <div className="text-xs text-brand-black/50 uppercase tracking-wider">Shop</div>
        <h1 className="font-serif text-4xl md:text-5xl text-brand-black mt-1">
          {showWishlist ? "Your Wishlist" : category || "All Collection"}
        </h1>
        <p className="mt-2 text-brand-black/60 text-sm">{filtered.length} products</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters */}
        <button
          onClick={() => setFiltersOpen(true)}
          className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-brand-black/20 text-sm w-fit"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>

        <aside
          className={`${filtersOpen ? "fixed inset-0 z-50 bg-black/40" : "hidden"} lg:relative lg:block lg:bg-transparent lg:w-64 shrink-0`}
          onClick={() => setFiltersOpen(false)}
        >
          <div
            className="bg-white lg:bg-transparent p-6 lg:p-0 h-full lg:h-auto w-80 lg:w-full max-w-full overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between lg:hidden mb-4">
              <h3 className="font-serif text-lg">Filters</h3>
              <button onClick={() => setFiltersOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <FilterBlock title="Category">
              {categories.map((c) => (
                <label key={c} className="flex items-center gap-2 text-sm cursor-pointer py-1">
                  <input
                    type="checkbox"
                    checked={category === c}
                    onChange={() => setCategoryFilter(c)}
                    className="accent-brand-red"
                  />
                  {c}
                </label>
              ))}
            </FilterBlock>

            <FilterBlock title="Price">
              <input
                type="range"
                min={500}
                max={15000}
                step={500}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-brand-red"
              />
              <div className="text-xs text-brand-black/60 mt-1">
                Up to ₹{priceMax.toLocaleString("en-IN")}
              </div>
            </FilterBlock>

            <FilterBlock title="Colors">
              <div className="flex flex-wrap gap-2">
                {allColors.map((c) => {
                  const on = selectedColors.includes(c);
                  return (
                    <button
                      key={c}
                      onClick={() =>
                        setSelectedColors((prev) =>
                          on ? prev.filter((x) => x !== c) : [...prev, c],
                        )
                      }
                      className={`text-xs px-3 py-1 rounded-full border transition-colors ${on ? "bg-brand-red text-white border-brand-red" : "border-brand-black/15 hover:border-brand-red"}`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </FilterBlock>

            <FilterBlock title="Availability">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="accent-brand-red"
                />
                In stock only
              </label>
            </FilterBlock>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, fabrics, categories…"
              className="flex-1 px-4 py-3 rounded-full border border-pink-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 text-sm"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 rounded-full border border-pink-200 text-sm bg-white focus:border-brand-red focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-serif text-2xl text-brand-black">No products found</p>
              <p className="text-brand-black/60 text-sm mt-2">
                Try adjusting your filters or search.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-pink-100 py-5">
      <h4 className="font-serif text-brand-black mb-3">{title}</h4>
      <div className="space-y-1">{children}</div>
    </div>
  );
}
