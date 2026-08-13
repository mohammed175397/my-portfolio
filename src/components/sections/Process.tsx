import SectionHeading from '../layout/SectionHeading';
import { processSteps } from '../../data/content';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function Process() {
  const processRef = useScrollAnimation();
  return (
    <section id="process" ref={processRef} className="section-padding">
      <div className="section-container scroll-animate opacity-0">
        <SectionHeading
          label="Process"
          title="How we'll work together"
          description="A straightforward process designed to keep you informed and confident at every step."
        />

        <div className="mx-auto max-w-3xl">
          {processSteps.map((step, index) => (
            <div key={step.step} className="relative flex gap-6 pb-12 last:pb-0">
              {index < processSteps.length - 1 && (
                <div className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] w-px bg-surface-border" />
              )}

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-accent-light text-sm font-bold text-accent">
                {step.step}
              </div>

              <div className="pt-1">
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
