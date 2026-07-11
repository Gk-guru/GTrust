import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { products } from "@/lib/data";

export default function ProductsPage() {
  return (
    <section className="bg-white">
      <div className="max-w-content mx-auto px-6 lg:px-10 pt-16 md:pt-24 pb-24">
        <SectionHeading
          eyebrow="Catalog"
          title="Products"
          description="A small, considered catalog — every piece engineered before it's designed."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.1}>
              <div className="group border border-borderColor rounded-card overflow-hidden bg-white transition-all duration-300 hover:shadow-lift hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden bg-section flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
                    Product Image
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-accent text-xs font-medium uppercase tracking-wide mb-2">
                    {p.category}
                  </p>
                  <h3 className="font-heading font-semibold text-navy text-lg mb-2">
                    {p.name}
                  </h3>
                  <p className="text-textSecondary text-sm leading-relaxed mb-5">
                    {p.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-navy text-sm font-medium hover:text-accent transition-colors duration-300"
                  >
                    View Details <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
