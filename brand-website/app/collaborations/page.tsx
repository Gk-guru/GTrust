import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function CollaborationsPage() {
  return (
    <section className="bg-white">
      <div className="max-w-content mx-auto px-6 lg:px-10 pt-16 md:pt-24 pb-24">
        <SectionHeading
          eyebrow="Collaborations"
          title="Brand partners & tie-ups"
          description="We work alongside organizations that share our standard for quality and technology."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 mt-16">
          {Array.from({ length: 8 }, (_, i) => (
            <Reveal
              key={i}
              delay={(i % 4) * 0.06}
              className="flex items-center justify-center h-28 bg-section border border-borderColor rounded-card transition-all duration-300 hover:shadow-soft hover:-translate-y-1"
            >
              <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
                Partner Logo
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 bg-section border border-borderColor rounded-card p-10 md:p-14 text-center max-w-2xl mx-auto">
          <h2 className="font-heading font-semibold text-navy text-2xl md:text-3xl mb-4">
            Interested in partnering with us?
          </h2>
          <p className="text-textSecondary leading-relaxed mb-8">
            We take on a small number of collaborations each year with brands who share our approach to quality.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-btn bg-navy text-white font-medium text-[15px] transition-all duration-300 hover:bg-accent"
          >
            Start a conversation
          </a>
        </Reveal>
      </div>
    </section>
  );
}
