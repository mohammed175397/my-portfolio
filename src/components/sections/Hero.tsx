import Button from '../ui/Button';
import { ArrowUpRight } from 'lucide-react'; // استيراد الأيقونة من lucide-react

export default function Hero() {
  const phoneNumber = '0593283791';
  const whatsappUrl = `https://wa.me/${phoneNumber}`;
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      {/* Glow Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-10 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/3 blur-3xl" />
      </div>

      <div className="section-container">
        <div className="mx-auto max-w-6xl grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Content Column */}
          <div className="text-center lg:col-span-7 lg:text-left">
            {/* Availability Badge with Pulsing Dot */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md shadow-sm animate-fade-in">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              </span>
              <span className="text-sm font-medium text-white/90">
                Available for freelance projects
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl animate-slide-up">
              Building modern websites that turn your ideas into a{' '}
              <span className="text-[#739EC9]">professional digital experience</span>
            </h1>

            {/* Sub-headline (Improved Contrast) */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl animate-slide-up">
              I help businesses and entrepreneurs create fast, responsive, and
              visually polished websites using React — so you can focus on growing
              your business while your site works for you.
            </p>

            {/* CTA Buttons */}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start animate-slide-up">
                {/* Primary Action Button */}
                <button className="group inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/10 px-6 py-2.5 text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white/20 active:scale-95">
        
                {/* 1. انيميشن تقليب النص (Text Roll / Flip Effect) */}
                  <div className="relative h-6 overflow-hidden">
                    <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                      <span className="flex h-6 items-center text-base font-semibold tracking-wide">
                        Start Your Project
                      </span>
                      <span className="flex h-6 items-center text-base font-semibold tracking-wide text-white/90">
                        Start Your Project
                      </span>
                    </div>
                  </div>

                  {/* 2. انيميشن حركة السهم (Arrow Roll Effect) */}
                  <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 text-black transition-colors duration-300 group-hover:bg-white">
                    {/* السهم الأول يخرج للأعلى واليمين */}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-in-out group-hover:translate-x-5 group-hover:-translate-y-5" />
                    {/* السهم الثاني يدخل من الأسفل واليسار */}
                    <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-300 ease-in-out group-hover:translate-x-0 group-hover:translate-y-0" />
                  </span>

                </button>
                {/* Secondary Action Button */}
                {/* <Button href="#projects" variant="secondary" size="lg" className="border border-white/20 text-white hover:bg-white/10">
                  View My Work
                </Button> */}
              </div>
            </a>
          </div>

          {/* Image Column */}
          <div className="flex justify-center lg:col-span-5 animate-fade-in">
            <div className="relative group">
              {/* Decorative Glow Behind Image */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#739EC9]/30 to-blue-600/30 opacity-75 blur-2xl group-hover:opacity-100 transition duration-500"></div>
              
              {/* Profile Image Container */}
              <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl">
                <img
                  src="/mohammed.jpg"// تأكد من وضع صورتك في مجلد public
                  alt="Mohammed"
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}