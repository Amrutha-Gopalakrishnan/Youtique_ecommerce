import { Link } from "@tanstack/react-router";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { type Product } from "@/lib/products";
import { useShop, formatINR } from "@/lib/shop-store";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWished } = useShop();
  const wished = isWished(product.id);

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-pink-100/70 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="block relative aspect-[3/4] overflow-hidden bg-brand-pink/20"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-brand-red text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow">
            {product.discount}% OFF
          </span>
        )}
        {product.tags.includes("new") && (
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-brand-black text-[11px] font-semibold px-2.5 py-1 rounded-full">
            NEW
          </span>
        )}
      </Link>

      <button
        onClick={() => toggleWishlist(product.id)}
        aria-label="Wishlist"
        className="absolute top-3 right-3 mt-9 sm:mt-0 sm:top-14 z-10 p-2 rounded-full bg-white/90 backdrop-blur hover:bg-white shadow-sm hover:scale-110 transition-all"
      >
        <Heart
          size={16}
          className={wished ? "fill-brand-red text-brand-red" : "text-brand-black/70"}
        />
      </button>

      <div className="absolute inset-x-3 bottom-[112px] flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="flex-1 flex items-center justify-center gap-1.5 bg-white/95 backdrop-blur text-brand-black text-xs font-medium py-2.5 rounded-full shadow hover:bg-brand-black hover:text-white transition-colors"
        >
          <Eye size={14} /> Quick View
        </Link>
        <button
          onClick={() => addToCart(product.id)}
          className="flex-1 flex items-center justify-center gap-1.5 bg-brand-red text-white text-xs font-medium py-2.5 rounded-full shadow hover:bg-brand-red/90 transition-colors"
        >
          <ShoppingBag size={14} /> Add
        </button>
      </div>

      <div className="p-4">
        <div className="text-[11px] uppercase tracking-wider text-brand-red/80 font-medium">
          {product.category}
        </div>
        <Link to="/product/$id" params={{ id: product.id }}>
          <h3 className="mt-1 font-serif text-base text-brand-black line-clamp-1 group-hover:text-brand-red transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1 text-xs text-brand-black/60">
          <Star size={12} className="fill-yellow-500 text-yellow-500" />
          <span className="font-medium text-brand-black">{product.rating}</span>
          <span>· {product.reviews} reviews</span>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="font-semibold text-brand-black">{formatINR(product.price)}</span>
          {product.mrp > product.price && (
            <span className="text-xs text-brand-black/40 line-through">
              {formatINR(product.mrp)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
