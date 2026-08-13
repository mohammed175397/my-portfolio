import SectionHeading from '../layout/SectionHeading';
import Card from '../ui/Card';
import { whyWorkWithMe } from '../../data/content';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function WhyWorkWithMe() {
  const workWithMeRef = useScrollAnimation();
  return (
    <section id="why-me" ref={workWithMeRef} className="section-padding bg-[#0a0a0a]">
      <div className="section-container scroll-animate opacity-0">
        <SectionHeading
          label="Why Work With Me"
          title="More than just code"
          description="When you work with me, you get a partner who's invested in making your website a genuine asset for your business."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyWorkWithMe.map((item) => (
            <Card key={item.title}>
              <h3 className="font-semibold text-[#739EC9]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
