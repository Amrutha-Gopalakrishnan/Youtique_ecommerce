import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle, Mail, Phone, MapPin } from "lucide-react";
import { images } from "@/lib/images";
import { categories } from "@/lib/products";

export function Footer() {
  return (
    <footer className="bg-brand-black text-white/80 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <img
              src={images.logo}
              alt="Youtique by Nandhu"
              className="h-11 w-11 rounded-full ring-2 ring-brand-red/40"
            />
            <div>
              <div className="font-serif text-lg text-white">Youtique</div>
              <div className="text-[10px] tracking-[0.2em] text-brand-red uppercase">by Nandhu</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            A curated boutique of sarees, salwars, dress materials & bedsheets — handpicked with
            love.
          </p>
          <div className="flex gap-3 mt-5">
            <a
              href="#"
              className="p-2 rounded-full bg-white/10 hover:bg-brand-red transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-white/10 hover:bg-brand-red transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={16} />
            </a>
            <a
              href="mailto:hello@youtique.in"
              className="p-2 rounded-full bg-white/10 hover:bg-brand-red transition-colors"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white">
                Shop All
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white mb-4">Categories</h4>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c}>
                <Link to="/products" search={{ category: c } as never} className="hover:text-white">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white mb-4">Get in touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone size={14} className="mt-0.5 shrink-0" /> +91 98765 43210
            </li>
            <li className="flex items-start gap-2">
              <Mail size={14} className="mt-0.5 shrink-0" /> hello@youtique.in
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0" /> Coimbatore, Tamil Nadu
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-white/50 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Youtique by Nandhu. All rights reserved.</p>
          <p>Made with ♥ for women who love timeless fashion.</p>
        </div>
      </div>
    </footer>
  );
}
