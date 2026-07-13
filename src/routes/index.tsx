import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  Instagram,
  Star,
} from "lucide-react";
import { images } from "@/lib/images";
import { products, categories } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Youtique by Nandhu — Elegant Sarees, Salwars & Bedsheets" },
      {
        name: "description",
        content:
          "Shop handpicked sarees, salwar sets, dress materials and premium bedsheets. Boutique quality, delivered pan-India.",
      },
    ],
  }),
});

const categoryImages: Record<string, string> = {
  Sarees: images.catSaree,
  "Salwar Sets": images.catSalwar,
  "Dress Materials": images.catDress,
  Bedsheets: images.catBedsheet,
};

const testimonials = [
  {
    name: "Aishwarya R.",
    text: "The Banarasi silk saree I received was even more beautiful than the photos. Such rich fabric!",
    rating: 5,
  },
  {
    name: "Priya M.",
    text: "Loved my salwar set — perfect fit and gorgeous colors. Will shop again!",
    rating: 5,
  },
  {
    name: "Divya S.",
    text: "Bedsheet quality is top-notch. Soft, breathable and beautiful prints.",
    rating: 5,
  },
];

function Home() {
  const newArrivals = products.filter((p) => p.tags.includes("new")).slice(0, 4);
  const trending = products.filter((p) => p.tags.includes("trending")).slice(0, 4);
  const bestSellers = products.filter((p) => p.tags.includes("bestseller")).slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-pink-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="animate-fade-in">
            <span className="inline-block bg-white text-brand-red text-xs uppercase tracking-[0.2em] font-semibold px-4 py-1.5 rounded-full shadow-sm">
              Festive Collection 2025
            </span>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-brand-black">
              Elegance,
              <br />
              <span className="text-brand-red italic">handpicked</span> for you.
            </h1>
            <p className="mt-6 text-brand-black/70 text-base md:text-lg max-w-md">
              Discover boutique-curated sarees, salwar sets, dress materials & premium bedsheets —
              crafted for the woman who loves timeless style.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-brand-red text-white px-7 py-3.5 rounded-full font-medium hover:bg-brand-red/90 hover:scale-105 transition-all shadow-lg shadow-brand-red/20"
              >
                Shop the Collection <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border-2 border-brand-black text-brand-black px-7 py-3.5 rounded-full font-medium hover:bg-brand-black hover:text-white transition-colors"
              >
                Our Story
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-brand-black/60">
              <div>
                <div className="font-serif text-2xl text-brand-black">10k+</div>
                <div className="text-xs">Happy Customers</div>
              </div>
              <div className="h-10 w-px bg-brand-black/15" />
              <div>
                <div className="font-serif text-2xl text-brand-black">500+</div>
                <div className="text-xs">Boutique Pieces</div>
              </div>
              <div className="h-10 w-px bg-brand-black/15" />
              <div>
                <div className="font-serif text-2xl text-brand-black">4.9★</div>
                <div className="text-xs">Avg. Rating</div>
              </div>
            </div>
          </div>
          <div className="relative animate-scale-in">
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src={images.heroBanner}
                alt="Youtique Hero"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float">
              <div className="bg-brand-pink rounded-full p-2.5">
                <Sparkles size={20} className="text-brand-red" />
              </div>
              <div>
                <div className="text-xs text-brand-black/60">New in</div>
                <div className="font-serif text-sm text-brand-black">Festive Edit</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <SectionHeading eyebrow="Explore" title="Featured Collections" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((c) => (
            <Link
              key={c}
              to="/products"
              search={{ category: c } as never}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow hover:shadow-xl transition-all"
            >
              <img
                src={categoryImages[c]}
                alt={c}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-serif text-xl md:text-2xl">{c}</h3>
                <div className="mt-1 flex items-center gap-1 text-white/90 text-xs">
                  Shop now{" "}
                  <ArrowRight
                    size={12}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <ProductSection eyebrow="Just In" title="New Arrivals" items={newArrivals} />

      {/* Promo banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 my-16 md:my-24">
        <div className="relative rounded-3xl overflow-hidden bg-brand-black text-white p-10 md:p-16 grid md:grid-cols-2 gap-6 items-center">
          <div className="absolute inset-0 opacity-30">
            <img src={images.heroBanner2} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative">
            <span className="text-brand-red text-xs uppercase tracking-[0.2em] font-semibold">
              Limited Time
            </span>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl leading-tight">
              Wedding Edit — up to <span className="text-brand-red">40% off</span>
            </h2>
            <p className="mt-3 text-white/70 max-w-md">
              Bridal silks, festive salwars and heirloom Banarasis — reimagined for the modern
              bride.
            </p>
            <Link
              to="/products"
              search={{ category: "Sarees" } as never}
              className="mt-6 inline-flex items-center gap-2 bg-white text-brand-black px-6 py-3 rounded-full font-medium hover:bg-brand-red hover:text-white transition-colors"
            >
              Shop Wedding Edit <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <ProductSection eyebrow="Popular Now" title="Trending Pieces" items={trending} />

      {/* BEST SELLERS */}
      <ProductSection eyebrow="Loved by our tribe" title="Best Sellers" items={bestSellers} />

      {/* WHY SHOP */}
      <section className="bg-brand-pink-soft py-16 md:py-24 mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="The Youtique Promise" title="Why Shop With Us" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                Icon: Sparkles,
                title: "Handpicked Quality",
                text: "Each piece is curated by Nandhu herself for authentic craftsmanship.",
              },
              {
                Icon: Truck,
                title: "Pan-India Delivery",
                text: "Fast, tracked delivery across India in 3–5 business days.",
              },
              {
                Icon: ShieldCheck,
                title: "Easy 7-Day Returns",
                text: "Not the right fit? Return within 7 days, no questions asked.",
              },
              {
                Icon: HeartHandshake,
                title: "Personal Styling",
                text: "Chat with us on WhatsApp for personal styling advice.",
              },
            ].map(({ Icon, title, text }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-brand-pink flex items-center justify-center">
                  <Icon className="text-brand-red" size={22} />
                </div>
                <h3 className="mt-4 font-serif text-lg text-brand-black">{title}</h3>
                <p className="mt-1 text-sm text-brand-black/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
        <SectionHeading eyebrow="Kind words" title="From Our Customers" />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl border border-pink-100 p-6 shadow-sm">
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="mt-4 text-brand-black/80 leading-relaxed italic font-serif">
                "{t.text}"
              </p>
              <div className="mt-4 text-sm font-medium text-brand-red">— {t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 md:pb-24">
        <SectionHeading
          eyebrow="Follow us"
          title="@youtique.by.nandhu"
          cta={
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm text-brand-red hover:underline"
            >
              <Instagram size={16} /> Follow on Instagram
            </a>
          }
        />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {[images.ig1, images.ig2, images.ig3, images.ig4, images.ig5, images.ig6].map(
            (src, i) => (
              <a
                key={i}
                href="#"
                className="group relative aspect-square overflow-hidden rounded-xl"
              >
                <img
                  src={src}
                  alt="Instagram post"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/60 transition-colors flex items-center justify-center">
                  <Instagram
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    size={22}
                  />
                </div>
              </a>
            ),
          )}
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  cta,
}: {
  eyebrow: string;
  title: string;
  cta?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
      <div>
        <div className="text-brand-red text-xs uppercase tracking-[0.25em] font-semibold">
          {eyebrow}
        </div>
        <h2 className="mt-2 font-serif text-3xl md:text-4xl text-brand-black">{title}</h2>
      </div>
      {cta}
    </div>
  );
}

function ProductSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: typeof products;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        cta={
          <Link
            to="/products"
            className="text-sm text-brand-black/70 hover:text-brand-red inline-flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </Link>
        }
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
