import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CreditCard, Smartphone, Landmark, Wallet, Banknote, Tag, Lock } from "lucide-react";
import { useShop, formatINR } from "@/lib/shop-store";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
  head: () => ({
    meta: [
      { title: "Checkout — Youtique by Nandhu" },
      { name: "description", content: "Complete your order securely." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

const paymentMethods = [
  { id: "upi", label: "UPI", Icon: Smartphone, desc: "GPay, PhonePe, Paytm" },
  { id: "card", label: "Credit / Debit Card", Icon: CreditCard, desc: "Visa, Mastercard, RuPay" },
  { id: "netbanking", label: "Net Banking", Icon: Landmark, desc: "All major banks" },
  { id: "wallet", label: "Wallets", Icon: Wallet, desc: "Paytm, Mobikwik, Amazon Pay" },
  { id: "cod", label: "Cash on Delivery", Icon: Banknote, desc: "Pay when you receive" },
];

function CheckoutPage() {
  const { cartItemsDetailed, subtotal, shipping, discount, total, clearCart } = useShop();
  const navigate = useNavigate();
  const [payment, setPayment] = useState("upi");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  if (cartItemsDetailed.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl">Your cart is empty</h1>
        <Link to="/products" className="mt-4 inline-block text-brand-red hover:underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `YT${Date.now().toString().slice(-8)}`;
    clearCart();
    navigate({ to: "/order-success", search: { order: orderId } as never });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <h1 className="font-serif text-4xl text-brand-black mb-8">Checkout</h1>

      <form onSubmit={submit} className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Section title="Shipping Address">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Full Name" name="name" required />
              <Input label="Phone Number" name="phone" type="tel" required />
              <Input label="Email" name="email" type="email" required className="sm:col-span-2" />
              <Input label="Address Line" name="address" required className="sm:col-span-2" />
              <Input label="City" name="city" required />
              <Input label="State" name="state" required />
              <Input label="Pincode" name="pincode" required />
              <Input label="Landmark (optional)" name="landmark" />
            </div>
          </Section>

          <Section title="Payment Method">
            <div className="space-y-3">
              {paymentMethods.map(({ id, label, Icon, desc }) => (
                <label
                  key={id}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${payment === id ? "border-brand-red bg-brand-red/5" : "border-brand-black/10 hover:border-brand-red/40"}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={id}
                    checked={payment === id}
                    onChange={() => setPayment(id)}
                    className="accent-brand-red"
                  />
                  <Icon size={22} className="text-brand-red" />
                  <div className="flex-1">
                    <div className="font-medium text-brand-black">{label}</div>
                    <div className="text-xs text-brand-black/60">{desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </Section>

          <Section title="Coupon Code">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-black/40"
                />
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Try YOUTIQUE10"
                  className="w-full pl-11 pr-4 py-3 rounded-full border border-pink-200 focus:outline-none focus:border-brand-red text-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => setCouponApplied(coupon.trim().length > 0)}
                className="px-6 rounded-full bg-brand-black text-white text-sm font-medium hover:bg-brand-red transition-colors"
              >
                Apply
              </button>
            </div>
            {couponApplied && (
              <p className="mt-2 text-sm text-green-700">
                Coupon applied — enjoy an extra festive touch!
              </p>
            )}
          </Section>
        </div>

        <aside className="lg:sticky lg:top-24 h-fit bg-brand-pink-soft rounded-2xl p-6">
          <h2 className="font-serif text-2xl text-brand-black">Order Summary</h2>
          <div className="mt-4 space-y-3 max-h-64 overflow-auto pr-1">
            {cartItemsDetailed.map((it) => (
              <div key={it.productId} className="flex gap-3 items-center text-sm">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-white shrink-0">
                  <img src={it.product.images[0]} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate font-medium text-brand-black">{it.product.name}</div>
                  <div className="text-xs text-brand-black/60">Qty {it.qty}</div>
                </div>
                <div className="font-medium">{formatINR(it.product.price * it.qty)}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-5 border-t border-brand-black/10 space-y-2 text-sm">
            <Row label="Subtotal" value={formatINR(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? "FREE" : formatINR(shipping)} />
            {discount > 0 && <Row label="Discount" value={`- ${formatINR(discount)}`} highlight />}
            <div className="pt-3 border-t border-brand-black/10 flex justify-between font-serif text-lg">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 w-full flex items-center justify-center gap-2 bg-brand-red text-white py-4 rounded-full font-medium hover:bg-brand-red/90 shadow-lg transition-colors"
          >
            <Lock size={16} /> Place Order · {formatINR(total)}
          </button>
          <p className="text-xs text-brand-black/60 text-center mt-3">
            Demo checkout — no real payment.
          </p>
        </aside>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-pink-100 rounded-2xl p-6 shadow-sm">
      <h2 className="font-serif text-xl text-brand-black mb-4">{title}</h2>
      {children}
    </div>
  );
}

function Input({
  label,
  className = "",
  ...rest
}: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-medium text-brand-black/70 uppercase tracking-wider">
        {label}
      </span>
      <input
        {...rest}
        className="mt-1.5 w-full px-4 py-3 rounded-xl border border-pink-200 focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 text-sm"
      />
    </label>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-brand-black/70">{label}</span>
      <span className={highlight ? "text-green-700 font-medium" : "font-medium"}>{value}</span>
    </div>
  );
}
