import { siteConfig } from '../../data/content';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function Contact() {

  const contectRef = useScrollAnimation();

  return (
    <section id="contact" ref={contectRef} className="section-padding bg-[#0a0a0a]">
      <div className="section-container scroll-animate opacity-0">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider  text-[#739EC9]">
            Contact
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Have a project in mind? Let's build it together.
          </h2>

          <p className="mt-4 text-lg text-ink-muted">
            Feel free to reach out to me through LinkedIn or Instagram.
            I'd be happy to hear about your project.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-xl">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl border border-[#739EC9]/30 bg-[#171717] px-8 py-4 text-center text-sm font-semibold text-[#739EC9] transition-all hover:border-[#739EC9] hover:bg-[#739EC9]/10 sm:w-auto"
            >
              LinkedIn
            </a>

            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl border border-[#739EC9]/30 bg-[#171717] px-8 py-4 text-center text-sm font-semibold text-[#739EC9] transition-all hover:border-[#739EC9] hover:bg-[#739EC9]/10 sm:w-auto"
            >
              Instagram
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="w-full rounded-xl border border-[#739EC9]/30 bg-[#171717] px-7 py-4 text-center text-sm font-semibold text-[#739EC9] transition-all hover:border-[#739EC9] hover:bg-[#739EC9]/10 sm:w-auto"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}