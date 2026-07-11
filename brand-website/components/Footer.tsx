import Link from "next/link";
import { Linkedin, Instagram, Twitter } from "lucide-react";
import { navLinks, site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-borderColor">
      <div className="max-w-content mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <span className="font-heading font-bold text-xl text-navy">
              {site.name}
            </span>
            <p className="text-textSecondary text-sm leading-relaxed mt-4 max-w-xs">
              {site.description}
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-navy text-sm uppercase tracking-wide mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-textSecondary text-sm hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-navy text-sm uppercase tracking-wide mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-textSecondary">
              <li>{site.email}</li>
              <li>{site.phone}</li>
              <li>{site.address}</li>
            </ul>
            <div className="flex gap-4 mt-5">
              <a href="#" aria-label="LinkedIn" className="text-navy hover:text-accent transition-colors duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" aria-label="Instagram" className="text-navy hover:text-accent transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Twitter" className="text-navy hover:text-accent transition-colors duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-borderColor mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-textSecondary text-xs">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-textSecondary">
            <a href="#" className="hover:text-accent transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
