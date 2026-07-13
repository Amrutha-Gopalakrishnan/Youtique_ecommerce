import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { CheckCircle2, Package, Home, Truck } from "lucide-react";

const searchSchema = z.object({
  order: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/order-success")({
  validateSearch: zodValidator(searchSchema),
  component: OrderSuccessPage,
  head: () => ({
    meta: [
      { title: "Order Confirmed — Youtique by Nandhu" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function OrderSuccessPage() {
  const { order } = Route.useSearch();
  const orderId = order || `YT${Date.now().toString().slice(-8)}`;
  const eta = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 md:py-24 text-center">
      <div className="relative inline-flex">
        <div className="absolute inset-0 rounded-full bg-brand-red/20 blur-2xl animate-pulse" />
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-brand-red to-brand-red/70 flex items-center justify-center shadow-xl animate-scale-in">
          <CheckCircle2 size={48} className="text-white" strokeWidth={2.5} />
        </div>
      </div>

      <h1 className="mt-8 font-serif text-4xl md:text-5xl text-brand-black">Thank you!</h1>
      <p className="mt-3 text-brand-black/70">
        Your order has been placed successfully. We'll send you a confirmation email shortly.
      </p>

      <div className="mt-8 bg-brand-pink-soft rounded-2xl p-6 text-left">
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs uppercase tracking-wider text-brand-black/60">Order Number</div>
            <div className="mt-1 font-serif text-xl text-brand-black">#{orderId}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-brand-black/60">
              Estimated Delivery
            </div>
            <div className="mt-1 font-serif text-xl text-brand-black">{eta}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-3 text-xs">
        <Step Icon={Package} label="Order Placed" active />
        <Step Icon={Truck} label="Out for Delivery" />
        <Step Icon={Home} label="Delivered" />
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-full font-medium hover:bg-brand-red/90 transition-colors shadow-lg"
        >
          Continue Shopping
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 border-2 border-brand-black/15 text-brand-black px-6 py-3 rounded-full font-medium hover:bg-brand-black hover:text-white transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

function Step({ Icon, label, active }: { Icon: typeof Package; label: string; active?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center gap-2 p-4 rounded-xl border ${active ? "border-brand-red bg-white text-brand-red" : "border-brand-black/10 text-brand-black/40"}`}
    >
      <Icon size={22} />
      <span className="font-medium">{label}</span>
    </div>
  );
}
