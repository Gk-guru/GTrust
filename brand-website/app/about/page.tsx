import { Compass, Eye, HeartHandshake, Target } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { coreValues, founder, site } from "@/lib/data";

const icons = [Target, Eye, Compass, HeartHandshake];

export default function AboutPage() {
  return (
    <>
      <section className="bg-white">
        <div className="max-w-content mx-auto px-6 lg:px-10 pt-16 md:pt-24 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
              About {site.name}
            </p>
            <h1 className="font-heading font-bold text-navy text-4xl md:text-5xl leading-tight mb-6">
              Our Story
            </h1>
            <p className="text-textSecondary text-lg leading-relaxed mb-4">
              GTRUST Private Limited develops software products, web applications, mobile applications, and enterprise solutions with a focus on quality, trust, and practical scalability.
            </p>
            <p className="text-textSecondary text-lg leading-relaxed">
              Our approach combines disciplined engineering with modern product design to deliver technology that supports teams and business goals.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="aspect-[4/5] rounded-card overflow-hidden shadow-lift bg-section border border-borderColor flex items-center justify-center">
              <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
                About Image
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-section">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal className="bg-white border border-borderColor rounded-card p-8">
            <h2 className="font-heading font-semibold text-navy text-2xl mb-3">
              Mission
            </h2>
            <p className="text-textSecondary leading-relaxed">
              To design and build products of lasting quality that earn
              trust through craft, not marketing.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="bg-white border border-borderColor rounded-card p-8">
            <h2 className="font-heading font-semibold text-navy text-2xl mb-3">
              Vision
            </h2>
            <p className="text-textSecondary leading-relaxed">
              A world where premium no longer means excessive — where good
              design is simply the standard.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-20 md:py-28">
          <SectionHeading
            eyebrow="What we stand for"
            title="Core Values"
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {coreValues.map((value, i) => {
              const Icon = icons[i];
              return (
                <Reveal
                  key={value.title}
                  delay={i * 0.08}
                  className="border border-borderColor rounded-card p-7 transition-all duration-300 hover:shadow-lift hover:-translate-y-1"
                >
                  <div className="w-11 h-11 rounded-btn bg-section flex items-center justify-center mb-5">
                    <Icon className="text-accent" size={20} />
                  </div>
                  <h3 className="font-heading font-semibold text-navy text-lg mb-2">
                    {value.title}
                  </h3>
                  <p className="text-textSecondary text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-section">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-20 md:py-24 text-center max-w-2xl">
          <Reveal>
            <h2 className="font-heading font-semibold text-navy text-3xl md:text-4xl leading-tight mb-5">
              Brand Philosophy
            </h2>
            <p className="text-textSecondary text-lg leading-relaxed">
              We believe restraint is a form of respect — for the material,
              for the customer, and for the work itself. Every product we
              ship is something simpler than what we started with.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-content mx-auto px-6 lg:px-10 py-20 md:py-28">
          <SectionHeading
            eyebrow="Founder"
            title="Gurukiran"
            description="Founder & Software Engineer leading technology strategy, application development, and product delivery."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-14 items-center">
            <Reveal>
              <div className="aspect-[4/5] rounded-card overflow-hidden bg-section border border-borderColor flex items-center justify-center">
                <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
                  Founder Image
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-6">
                <div>
                  <p className="text-accent text-xs font-medium uppercase tracking-wide mb-2">
                    {founder.role}
                  </p>
                  <h3 className="font-heading font-semibold text-navy text-2xl mb-4">
                    {founder.name}
                  </h3>
                  <p className="text-textSecondary text-sm leading-relaxed">
                    {founder.summary}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-borderColor rounded-card p-6">
                    <h4 className="font-heading font-semibold text-navy text-lg mb-3">
                      Founder Expertise
                    </h4>
                    <ul className="text-textSecondary text-sm leading-relaxed space-y-2">
                      {founder.highlights.map((item) => (
                        <li key={item} className="relative pl-5">
                          <span className="absolute left-0 text-accent">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border border-borderColor rounded-card p-6">
                    <h4 className="font-heading font-semibold text-navy text-lg mb-3">
                      Skills & Languages
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-textSecondary text-sm leading-relaxed">
                      <div>
                        <p className="font-medium text-navy mb-2">Languages</p>
                        <ul className="space-y-2">
                          {founder.languages.map((language) => (
                            <li key={language}>{language}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-navy mb-2">Technical Skills</p>
                        <ul className="space-y-2">
                          {founder.skills.map((skill) => (
                            <li key={skill}>{skill}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
