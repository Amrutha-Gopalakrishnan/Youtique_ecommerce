import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useShop, formatINR } from "@/lib/shop-store";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({
    meta: [
      { title: "Your Cart — Youtique by Nandhu" },
      { name: "description", content: "Review the pieces in your bag before checkout." },
    ],
  }),
});

function CartPage() {
  const { cartItemsDetailed, updateQty, removeFromCart, subtotal, shipping, discount, total } =
    useShop();

  if (cartItemsDetailed.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-brand-pink flex items-center justify-center">
          <ShoppingBag size={32} className="text-brand-red" />
        </div>
        <h1 className="mt-6 font-serif text-4xl text-brand-black">Your bag is empty</h1>
        <p className="mt-2 text-brand-black/60">Discover our collection and add pieces you love.</p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-full font-medium hover:bg-brand-red/90 transition-colors"
        >
          Continue Shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <h1 className="font-serif text-4xl text-brand-black mb-8">Shopping Bag</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItemsDetailed.map((item) => (
            <div
              key={item.productId}
              className="flex gap-4 bg-white border border-pink-100 rounded-2xl p-4 shadow-sm"
            >
              <Link
                to="/product/$id"
                params={{ id: item.productId }}
                className="w-24 h-32 sm:w-28 sm:h-36 rounded-xl overflow-hidden bg-brand-pink-soft shrink-0"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs text-brand-red font-medium uppercase tracking-wider">
                      {item.product.category}
                    </div>
                    <Link
                      to="/product/$id"
                      params={{ id: item.productId }}
                      className="font-serif text-lg text-brand-black hover:text-brand-red"
                    >
                      {item.product.name}
                    </Link>
                    <div className="text-xs text-brand-black/60 mt-1 flex flex-wrap gap-x-3">
                      {item.color && <span>Color: {item.color}</span>}
                      {item.size && <span>Size: {item.size}</span>}
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 rounded-full hover:bg-brand-red/10 text-brand-black/60 hover:text-brand-red"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="inline-flex items-center border border-brand-black/15 rounded-full">
                    <button
                      onClick={() => updateQty(item.productId, item.qty - 1)}
                      className="p-2 hover:bg-brand-pink-soft"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-4 text-sm font-medium">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.productId, item.qty + 1)}
                      className="p-2 hover:bg-brand-pink-soft"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-brand-black">
                      {formatINR(item.product.price * item.qty)}
                    </div>
                    {item.product.mrp > item.product.price && (
                      <div className="text-xs text-brand-black/40 line-through">
                        {formatINR(item.product.mrp * item.qty)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm text-brand-black/70 hover:text-brand-red mt-4"
          >
            ← Continue shopping
          </Link>
        </div>

        <aside className="lg:sticky lg:top-24 h-fit bg-brand-pink-soft rounded-2xl p-6">
          <h2 className="font-serif text-2xl text-brand-black">Order Summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <Row label="Subtotal" value={formatINR(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? "FREE" : formatINR(shipping)} />
            {discount > 0 && (
              <Row label="Loyalty discount" value={`- ${formatINR(discount)}`} highlight />
            )}
            <div className="border-t border-brand-black/10 pt-3 flex justify-between font-serif text-lg text-brand-black">
              <dt>Grand Total</dt>
              <dd>{formatINR(total)}</dd>
            </div>
          </dl>
          <Link
            to="/checkout"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-brand-red text-white py-4 rounded-full font-medium hover:bg-brand-red/90 shadow-lg transition-colors"
          >
            Proceed to Checkout <ArrowRight size={16} />
          </Link>
          <p className="text-xs text-brand-black/60 text-center mt-3">
            Secure checkout · Easy returns
          </p>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-brand-black/70">{label}</dt>
      <dd className={highlight ? "text-green-700 font-medium" : "text-brand-black font-medium"}>
        {value}
      </dd>
    </div>
  );
}
