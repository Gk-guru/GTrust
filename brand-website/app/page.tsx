import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Users } from "lucide-react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { partners, products, site } from "@/lib/data";

export default function HomePage() {
  const featured = products.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-white">
        <div className="max-w-content mx-auto px-6 lg:px-10 pt-24 md:pt-32 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="text-accent font-body font-semibold text-xl sm:text-2xl tracking-wide uppercase mb-5">
              {site.name}
            </p>
            <h1 className="font-heading font-bold text-navy text-6xl sm:text-7xl lg:text-[5rem] leading-[1.02] tracking-tight mb-6">
              {site.tagline}
            </h1>
            <p className="text-textSecondary text-lg leading-relaxed mb-9 max-w-lg">
              {site.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/products">
                Explore Products <ArrowRight size={17} className="ml-2" />
              </Button>
              <Button href="/about" variant="secondary">
                Our Story
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="aspect-[4/5] rounded-card overflow-hidden shadow-lift bg-section border border-borderColor flex items-center justify-center">
              <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
                Hero Image
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-section border-y border-borderColor">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { icon: ShieldCheck, label: "Trusted by 200+ clients worldwide" },
            { icon: Sparkles, label: "Award-winning technology design" },
            { icon: Users, label: "A team obsessed with craft" },
          ].map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08} className="flex items-center gap-3">
              <item.icon className="text-accent shrink-0" size={22} />
              <span className="text-navy text-sm font-medium">{item.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Featured"
              title="Products built to outlast trends"
              description="A small, considered catalog — every piece engineered before it's designed."
            />
            <Link
              href="/products"
              className="text-navy font-medium text-sm inline-flex items-center gap-2 hover:text-accent transition-colors duration-300 shrink-0"
            >
              View all products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <div className="group border border-borderColor rounded-card overflow-hidden bg-white transition-all duration-300 hover:shadow-lift hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden bg-section flex items-center justify-center transition-transform duration-300 group-hover:shadow-soft">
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
                    <p className="text-textSecondary text-sm leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="bg-section">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="aspect-[4/3] rounded-card overflow-hidden shadow-soft bg-section border border-borderColor flex items-center justify-center">
              <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
                About Image
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
              About {site.name}
            </p>
            <h2 className="font-heading font-semibold text-navy text-3xl md:text-4xl leading-tight mb-5">
              A decade of building digital products for teams who rely on quality
            </h2>
            <p className="text-textSecondary text-base md:text-lg leading-relaxed mb-8">
              We started {site.name} to prove that premium technology and honest
              engineering don&apos;t have to be at odds. Every product carries
              that belief through.
            </p>
            <Button href="/about" variant="secondary">
              Read our story
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Collaborations preview */}
      <section className="bg-section">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-20 md:py-24">
          <SectionHeading
            eyebrow="Collaborations"
            title="In good company"
            align="center"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-12">
            {partners.slice(0, 8).map((partner, i) => (
              <Reveal
                key={partner}
                delay={i * 0.05}
                className="flex items-center justify-center h-20 bg-white border border-borderColor rounded-card"
              >
                <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
                  Partner Logo
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-navy">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-20 md:py-24 text-center">
          <Reveal>
            <h2 className="font-heading font-semibold text-white text-3xl md:text-4xl leading-tight mb-5">
              Let&apos;s build something lasting
            </h2>
            <p className="text-slate-300 text-base md:text-lg max-w-xl mx-auto mb-9">
              Whether it&apos;s a product, a partnership, or just a question —
              we&apos;d like to hear from you.
            </p>
            <Button
              href="/contact"
              className="!bg-white !text-navy hover:!bg-accent hover:!text-white"
            >
              Get in touch <ArrowRight size={17} className="ml-2" />
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
