import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Sparkles, Award, Users } from "lucide-react";
import { images } from "@/lib/images";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — Youtique by Nandhu" },
      {
        name: "description",
        content:
          "The story behind Youtique by Nandhu — a boutique built on love, craft, and elegance.",
      },
      { property: "og:image", content: images.heroBanner2 },
    ],
  }),
});

function AboutPage() {
  return (
    <div>
      <section className="relative bg-brand-pink-soft py-20 md:py-28 overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center relative">
          <span className="text-brand-red text-xs uppercase tracking-[0.3em] font-semibold">
            Our Story
          </span>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl text-brand-black leading-tight">
            A boutique built on <span className="italic text-brand-red">love and craft</span>.
          </h1>
          <p className="mt-6 text-brand-black/70 max-w-2xl mx-auto leading-relaxed">
            Youtique by Nandhu started as a passion project — one woman's dream to bring authentic
            Indian craftsmanship to every wardrobe. Today, we serve thousands of women who love
            timeless, elegant fashion.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <img
          src={images.heroBanner}
          alt="Boutique"
          className="rounded-3xl shadow-2xl aspect-[4/5] object-cover"
        />
        <div>
          <span className="text-brand-red text-xs uppercase tracking-[0.25em] font-semibold">
            Founder's note
          </span>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl text-brand-black">
            Handpicked, always.
          </h2>
          <p className="mt-5 text-brand-black/70 leading-relaxed">
            Every piece at Youtique is chosen by me, Nandhu, from weavers and artisans across India.
            From the rich Banarasi silks of Varanasi to the airy cottons of Chettinad — I travel,
            curate, and hand-select every single item you see on our store.
          </p>
          <p className="mt-4 text-brand-black/70 leading-relaxed">
            This isn't just clothing. It's stories, heritage, and the pride of Indian craftsmanship
            — reimagined for the modern woman.
          </p>
          <div className="mt-6 font-serif italic text-brand-red text-lg">— Nandhu</div>
        </div>
      </section>

      <section className="bg-brand-pink-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                Icon: Sparkles,
                title: "Our Mission",
                text: "To make authentic, handcrafted Indian fashion accessible to every woman — with elegance and honesty.",
              },
              {
                Icon: Heart,
                title: "Our Vision",
                text: "A world where every wardrobe celebrates the artistry of Indian weavers and the confidence of the women who wear their creations.",
              },
              {
                Icon: Award,
                title: "Our Promise",
                text: "Uncompromising quality, transparent pricing, and personal styling for every customer — always.",
              },
            ].map(({ Icon, title, text }) => (
              <div key={title} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-brand-pink flex items-center justify-center">
                  <Icon className="text-brand-red" size={22} />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-brand-black">{title}</h3>
                <p className="mt-2 text-brand-black/70 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24 text-center">
        <span className="text-brand-red text-xs uppercase tracking-[0.25em] font-semibold">
          Why choose us
        </span>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl text-brand-black">
          Boutique quality. Personal touch.
        </h2>
        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { n: "10k+", l: "Happy customers" },
            { n: "500+", l: "Curated pieces" },
            { n: "50+", l: "Artisan partners" },
            { n: "4.9★", l: "Average rating" },
          ].map((s) => (
            <div key={s.l} className="bg-brand-pink-soft rounded-2xl p-8">
              <div className="font-serif text-4xl md:text-5xl text-brand-red">{s.n}</div>
              <div className="mt-1 text-sm text-brand-black/70">{s.l}</div>
            </div>
          ))}
        </div>

        <Link
          to="/products"
          className="mt-12 inline-flex items-center gap-2 bg-brand-red text-white px-8 py-4 rounded-full font-medium hover:bg-brand-red/90 shadow-lg transition-colors"
        >
          <Users size={18} /> Join our community
        </Link>
      </section>
    </div>
  );
}
