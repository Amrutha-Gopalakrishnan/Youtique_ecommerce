import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  RotateCcw,
  Zap,
} from "lucide-react";
import { getProductById, products, type Product } from "@/lib/products";
import { formatINR, useShop } from "@/lib/shop-store";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProductById(params.id);
    if (!product) throw notFound();
    return { product: product! };
  },
  component: ProductPage,
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Youtique by Nandhu` },
          { name: "description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.images[0] },
        ]
      : [{ title: "Product not found" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="py-20 text-center">
      <h1 className="font-serif text-3xl">Product not found</h1>
      <Link to="/products" className="mt-4 inline-block text-brand-red hover:underline">
        Back to shop
      </Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const navigate = Route.useNavigate();
  const { addToCart, toggleWishlist, isWished } = useShop();
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center text-xs text-brand-black/50 gap-1 mb-6">
        <Link to="/" className="hover:text-brand-red">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link to="/products" className="hover:text-brand-red">
          Shop
        </Link>
        <ChevronRight size={12} />
        <Link
          to="/products"
          search={{ category: product.category } as never}
          className="hover:text-brand-red"
        >
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-brand-black">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Gallery */}
        <div>
          <div
            className="relative aspect-square rounded-2xl overflow-hidden bg-brand-pink-soft cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoomPos(null)}
          >
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300"
              style={
                zoomPos
                  ? { transform: `scale(2)`, transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
                  : undefined
              }
            />
            {product.discount > 0 && (
              <span className="absolute top-4 left-4 bg-brand-red text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                {product.discount}% OFF
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${activeImage === i ? "border-brand-red" : "border-transparent hover:border-brand-red/40"}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand-red font-semibold">
            {product.category}
          </div>
          <h1 className="mt-2 font-serif text-3xl md:text-4xl text-brand-black">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
              {product.rating} <Star size={11} className="fill-white" />
            </div>
            <span className="text-sm text-brand-black/60">{product.reviews} reviews</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-serif text-3xl text-brand-black">{formatINR(product.price)}</span>
            {product.mrp > product.price && (
              <>
                <span className="text-brand-black/40 line-through">{formatINR(product.mrp)}</span>
                <span className="text-brand-red font-semibold text-sm">
                  {product.discount}% off
                </span>
              </>
            )}
          </div>
          <p className="text-xs text-green-700 font-medium mt-1">inclusive of all taxes</p>

          <p className="mt-6 text-brand-black/70 leading-relaxed">{product.description}</p>

          {/* Colors */}
          <div className="mt-6">
            <div className="text-sm font-medium text-brand-black mb-2">
              Color: <span className="text-brand-black/60">{color}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`px-4 py-2 rounded-full border-2 text-sm transition-colors ${color === c ? "border-brand-red bg-brand-red/5 text-brand-red" : "border-brand-black/15 hover:border-brand-red/50"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-5">
            <div className="text-sm font-medium text-brand-black mb-2">
              Size: <span className="text-brand-black/60">{size}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-12 px-4 py-2 rounded-full border-2 text-sm transition-colors ${size === s ? "border-brand-red bg-brand-red/5 text-brand-red" : "border-brand-black/15 hover:border-brand-red/50"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-5">
            <div className="text-sm font-medium text-brand-black mb-2">Quantity</div>
            <div className="inline-flex items-center border border-brand-black/15 rounded-full overflow-hidden">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-3 hover:bg-brand-pink-soft"
              >
                <Minus size={14} />
              </button>
              <span className="px-5 font-medium">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-3 hover:bg-brand-pink-soft">
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            <button
              onClick={() => addToCart(product.id, { qty, color, size })}
              className="flex items-center justify-center gap-2 bg-brand-black text-white py-4 rounded-full font-medium hover:bg-brand-red transition-colors shadow-lg"
            >
              <ShoppingBag size={18} /> Add to Cart
            </button>
            <button
              onClick={() => {
                addToCart(product.id, { qty, color, size });
                navigate({ to: "/checkout" });
              }}
              className="flex items-center justify-center gap-2 bg-brand-red text-white py-4 rounded-full font-medium hover:bg-brand-red/90 transition-colors shadow-lg"
            >
              <Zap size={18} /> Buy Now
            </button>
          </div>
          <button
            onClick={() => toggleWishlist(product.id)}
            className="mt-3 w-full flex items-center justify-center gap-2 border-2 border-brand-black/15 py-3 rounded-full text-sm hover:border-brand-red hover:text-brand-red transition-colors"
          >
            <Heart
              size={16}
              className={isWished(product.id) ? "fill-brand-red text-brand-red" : ""}
            />
            {isWished(product.id) ? "Wishlisted" : "Add to Wishlist"}
          </button>

          {/* Delivery */}
          <div className="mt-8 grid sm:grid-cols-3 gap-3 text-xs">
            <InfoPill Icon={Truck} title="Free Delivery" text="On orders above ₹1,999" />
            <InfoPill Icon={RotateCcw} title="Easy Returns" text="7-day return policy" />
            <InfoPill Icon={ShieldCheck} title="Secure Checkout" text="100% safe payments" />
          </div>

          {/* Specifications */}
          <div className="mt-8 border-t border-pink-100 pt-6">
            <h3 className="font-serif text-xl text-brand-black mb-4">Specifications</h3>
            <dl className="grid grid-cols-2 gap-y-3 text-sm">
              <SpecRow label="Fabric" value={product.fabric} />
              <SpecRow label="Category" value={product.category} />
              <SpecRow label="Delivery" value={product.delivery} />
              <SpecRow label="Stock" value={product.inStock ? "In Stock" : "Out of Stock"} />
              <SpecRow label="Available Colors" value={product.colors.join(", ")} />
              <SpecRow label="Available Sizes" value={product.sizes.join(", ")} />
            </dl>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif text-3xl text-brand-black mb-8">You may also love</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function InfoPill({ Icon, title, text }: { Icon: typeof Truck; title: string; text: string }) {
  return (
    <div className="flex items-center gap-3 bg-brand-pink-soft rounded-xl p-3">
      <Icon size={20} className="text-brand-red shrink-0" />
      <div>
        <div className="font-medium text-brand-black">{title}</div>
        <div className="text-brand-black/60">{text}</div>
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-brand-black/60">{label}</dt>
      <dd className="text-brand-black font-medium">{value}</dd>
    </>
  );
}
