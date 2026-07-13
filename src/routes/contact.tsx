import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Instagram, MessageCircle, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Youtique by Nandhu" },
      {
        name: "description",
        content: "Reach out to Youtique by Nandhu — we'd love to hear from you.",
      },
    ],
  }),
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div>
      <section className="bg-brand-pink-soft py-16 md:py-20 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="text-brand-red text-xs uppercase tracking-[0.3em] font-semibold">
            Say hello
          </span>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl text-brand-black">Get in touch</h1>
          <p className="mt-4 text-brand-black/70">
            Questions, styling advice, or bulk orders — we're here for you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-4">
          <ContactCard
            Icon={Phone}
            title="Call us"
            text="+91 98765 43210"
            href="tel:+919876543210"
          />
          <ContactCard
            Icon={Mail}
            title="Email us"
            text="hello@youtique.in"
            href="mailto:hello@youtique.in"
          />
          <ContactCard
            Icon={MapPin}
            title="Visit boutique"
            text="No. 12, RS Puram, Coimbatore, TN"
          />

          <div className="flex gap-3 pt-2">
            <a
              href="https://wa.me/919876543210"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-full font-medium hover:bg-green-700 transition-colors"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a
              href="https://instagram.com"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              <Instagram size={18} /> Instagram
            </a>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="lg:col-span-3 bg-white border border-pink-100 rounded-2xl p-8 shadow-sm space-y-4"
        >
          <h2 className="font-serif text-2xl text-brand-black">Send us a message</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <Field label="Subject" name="subject" required />
          <label className="block">
            <span className="text-xs font-medium uppercase tracking-wider text-brand-black/70">
              Message
            </span>
            <textarea
              rows={5}
              required
              className="mt-1.5 w-full px-4 py-3 rounded-xl border border-pink-200 focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 text-sm resize-none"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-full font-medium hover:bg-brand-red/90 transition-colors shadow-lg"
          >
            <Send size={16} /> Send message
          </button>
          {sent && (
            <p className="text-green-700 text-sm">Thank you! We'll get back to you shortly. 💌</p>
          )}
        </form>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <div className="rounded-2xl overflow-hidden border border-pink-100 aspect-[16/6] bg-brand-pink-soft flex items-center justify-center">
          <div className="text-center">
            <MapPin size={40} className="mx-auto text-brand-red" />
            <p className="mt-3 font-serif text-xl text-brand-black">Map placeholder</p>
            <p className="text-sm text-brand-black/60">RS Puram, Coimbatore, Tamil Nadu</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactCard({
  Icon,
  title,
  text,
  href,
}: {
  Icon: typeof Phone;
  title: string;
  text: string;
  href?: string;
}) {
  const Wrapper: React.ElementType = href ? "a" : "div";
  return (
    <Wrapper
      href={href}
      className="flex items-start gap-4 p-5 bg-white border border-pink-100 rounded-2xl hover:border-brand-red transition-colors"
    >
      <div className="w-11 h-11 rounded-full bg-brand-pink flex items-center justify-center shrink-0">
        <Icon size={18} className="text-brand-red" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-brand-black/60">{title}</div>
        <div className="font-serif text-lg text-brand-black">{text}</div>
      </div>
    </Wrapper>
  );
}

function Field({
  label,
  ...rest
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wider text-brand-black/70">
        {label}
      </span>
      <input
        {...rest}
        className="mt-1.5 w-full px-4 py-3 rounded-xl border border-pink-200 focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 text-sm"
      />
    </label>
  );
}
