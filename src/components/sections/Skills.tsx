import SectionHeading from '../layout/SectionHeading';
import { technologies } from '../../data/content';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function Skills() {
  const skillsRef = useScrollAnimation();
  return (
    <section id="skills" ref={skillsRef} className="section-padding">
      <div className="section-container scroll-animate opacity-0">
        <SectionHeading
          label="Technologies"
          title="Tools I work with"
          description="Modern technologies chosen to build fast, reliable, and maintainable websites."
        />

        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-surface-border bg-white px-5 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-accent/30 hover:text-ink"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
