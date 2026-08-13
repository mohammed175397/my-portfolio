import SectionHeading from '../layout/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function About() {
  
  const aboutRef = useScrollAnimation()

  return (
    <section
      ref={aboutRef}
      id="about"
      className="section-padding bg-[#0a0a0a]"
    >
      <div className="section-container">
        <div className="scroll-animate opacity-0">
          <SectionHeading
            label="About"
            title="I build websites that work as hard as you do"
            description="I'm a Front-End Developer who specializes in turning ideas and designs into professional, high-quality web experiences."
          />
        </div>

        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2 md:gap-16">
          <div className="scroll-animate space-y-5 text-white leading-relaxed opacity-0">
            <p>
              Every business deserves a website that looks professional, loads
              fast, and makes it easy for customers to take action. That's what
              I deliver — not just code, but a digital presence that represents
              your brand with confidence.
            </p>
            <p>
              I work closely with clients to understand their goals, then build
              responsive, user-friendly websites using modern tools like React
              and TypeScript. The result is a site that's clean, maintainable,
              and built to grow with your business.
            </p>
          </div>

          <div className="scroll-animate space-y-4 opacity-0">
            {[
              'Client-focused approach — your goals come first',
              'Responsive design that works on every device',
              "Clean code that's easy to maintain and extend",
              'Clear communication throughout the project',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent">
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <p className="text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}