import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const projects = [
  { title: "Project One", description: "A technology product designed to simplify enterprise workflows." },
  { title: "Project Two", description: "A mobile application built for seamless user engagement." },
  { title: "Project Three", description: "A web application delivering scalable digital experiences." },
  { title: "Project Four", description: "An enterprise solution engineered for reliability and growth." },
];

export default function ProjectsPage() {
  return (
    <section className="bg-white">
      <div className="max-w-content mx-auto px-6 lg:px-10 pt-16 md:pt-24 pb-24">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work and product initiatives"
          description="A curated view of technology work that reflects our capability across web, mobile, and enterprise solutions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={i * 0.08}
              className="border border-borderColor rounded-card overflow-hidden bg-white"
            >
              <div className="aspect-[4/3] bg-section border-b border-borderColor flex items-center justify-center">
                <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
                  Project Image
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading font-semibold text-navy text-xl mb-3">
                  {project.title}
                </h3>
                <p className="text-textSecondary text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
