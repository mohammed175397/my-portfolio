import SectionHeading from "../layout/SectionHeading";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { projects } from "../../data/projects";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

export default function Projects() {
  const projectsRef = useScrollAnimation();

  return (
    <section
      id="projects"
      ref={projectsRef}
      className="section-padding bg-[#0a0a0a]"
    >
      <div className="section-container scroll-animate opacity-0">
        <SectionHeading
          label="Projects"
          title="Work that speaks for itself"
          description="A selection of projects that showcase my approach to building modern, user-focused web experiences."
        />

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-xl border border-surface-border bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-surface-muted">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>

              <div className="p-5 md:p-6">
                <h3 className="text-xl font-bold text-ink">{project.name}</h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <ul className="mt-5 space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-ink-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={project.liveUrl} target={"_blank"} size="sm">
                    Live Demo
                  </Button>

                  {project.sourceUrl && (
                    <Button
                      href={project.sourceUrl}
                      target={"_blank"}
                      variant="secondary"
                      size="sm"
                    >
                      Source Code
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
