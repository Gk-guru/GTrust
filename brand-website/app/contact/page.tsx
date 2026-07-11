import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/data";

export default function ContactPage() {
  return (
    <section className="bg-white">
      <div className="max-w-content mx-auto px-6 lg:px-10 pt-16 md:pt-24 pb-24">
        <SectionHeading
          eyebrow="Contact"
          title="Let's start a conversation"
          description="Whether it's a product question, a partnership, or press inquiry — we'd like to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-16">
          <Reveal className="lg:col-span-3">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2 space-y-4">
            <div className="border border-borderColor rounded-card p-6 flex items-start gap-4">
              <Mail className="text-accent shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-navy font-medium text-sm mb-1">Email</p>
                <p className="text-textSecondary text-sm">{site.email}</p>
              </div>
            </div>
            <div className="border border-borderColor rounded-card p-6 flex items-start gap-4">
              <Phone className="text-accent shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-navy font-medium text-sm mb-1">Phone</p>
                <p className="text-textSecondary text-sm">{site.phone}</p>
              </div>
            </div>
            <div className="border border-borderColor rounded-card p-6 flex items-start gap-4">
              <MapPin className="text-accent shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-navy font-medium text-sm mb-1">Address</p>
                <p className="text-textSecondary text-sm">{site.address}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-14">
          <div className="rounded-card overflow-hidden border border-borderColor h-80 md:h-96 bg-section flex items-center justify-center">
            <span className="text-textSecondary uppercase tracking-widest text-sm font-medium">
              Office Map Placeholder
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
