import { Link } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { images } from "@/lib/images";
import { useShop } from "@/lib/shop-store";
import { categories } from "@/lib/products";

export function Navbar() {
  const { cartCount, wishlist } = useShop();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    setOpen(false);
    window.location.href = `/products?q=${encodeURIComponent(q)}`;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <button
            className="md:hidden p-2 -ml-2 text-brand-black"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img
              src={images.logo}
              alt="Youtique by Nandhu"
              className="h-10 w-10 rounded-full ring-2 ring-brand-red/20"
            />
            <div className="leading-tight">
              <div className="font-serif text-lg font-semibold tracking-tight text-brand-black">
                Youtique
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-brand-red -mt-0.5">
                by Nandhu
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-black/80">
            <Link to="/" className="hover:text-brand-red transition-colors">
              Home
            </Link>
            <Link to="/products" className="hover:text-brand-red transition-colors">
              Shop
            </Link>
            <div className="relative group">
              <button className="hover:text-brand-red transition-colors">Categories</button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="bg-white shadow-xl rounded-xl border border-pink-100 p-2 min-w-[200px]">
                  {categories.map((c) => (
                    <Link
                      key={c}
                      to="/products"
                      search={{ category: c } as never}
                      className="block px-4 py-2 rounded-lg text-sm hover:bg-brand-pink/40 hover:text-brand-red"
                    >
                      {c}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link to="/about" className="hover:text-brand-red transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-brand-red transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 rounded-full hover:bg-brand-pink/40 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link
              to="/products"
              search={{ wishlist: "1" } as never}
              className="relative p-2 rounded-full hover:bg-brand-pink/40 transition-colors"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-red text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className="relative p-2 rounded-full hover:bg-brand-pink/40 transition-colors"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-red text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {searchOpen && (
          <form onSubmit={submitSearch} className="pb-4 animate-fade-in">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-black/40"
              />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search sarees, salwars, bedsheets…"
                className="w-full pl-11 pr-4 py-3 rounded-full border border-pink-200 bg-white focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 text-sm"
              />
            </div>
          </form>
        )}

        {open && (
          <div className="md:hidden pb-4 space-y-1 animate-fade-in">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-brand-pink/40"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-brand-pink/40"
            >
              Shop
            </Link>
            {categories.map((c) => (
              <Link
                key={c}
                to="/products"
                search={{ category: c } as never}
                onClick={() => setOpen(false)}
                className="block px-6 py-2 rounded-lg text-sm text-brand-black/70 hover:bg-brand-pink/40"
              >
                {c}
              </Link>
            ))}
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-brand-pink/40"
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-brand-pink/40"
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
