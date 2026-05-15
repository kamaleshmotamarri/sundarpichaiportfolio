import { GoogleIcon } from "@/components/GoogleIcon";

const focusAreas = [
  {
    title: "Artificial Intelligence",
    description:
      "Leading Google's AI-first strategy with Gemini, Search, and responsible AI development.",
    accent: "text-google-blue",
  },
  {
    title: "Products & Platforms",
    description:
      "Overseeing Search, Maps, YouTube, Android, Cloud, and the tools billions use daily.",
    accent: "text-google-red",
  },
  {
    title: "Accessibility",
    description:
      "Expanding internet access and building products that work for everyone, everywhere.",
    accent: "text-google-green",
  },
  {
    title: "Sustainability",
    description:
      "Driving carbon-free operations and sustainable technology across Alphabet.",
    accent: "text-google-yellow",
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-light tracking-tight text-foreground">
              Leadership
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              As CEO of Google and Alphabet, Sundar guides one of the world&apos;s
              most influential technology companies — balancing innovation with
              responsibility, scale with care, and ambition with humility.
            </p>
            <blockquote className="mt-8 border-l-4 border-google-blue pl-6">
              <p className="text-lg italic leading-relaxed text-foreground/80">
                &ldquo;The progress of technology should ultimately serve people
                and make their lives better.&rdquo;
              </p>
              <cite className="mt-4 block text-sm text-muted not-italic">
                — Sundar Pichai
              </cite>
            </blockquote>
          </div>

          <div className="flex flex-col items-center border border-border bg-surface p-8 shadow-sm">
            <GoogleIcon className="h-12 w-12" />
            <p className="mt-6 text-center text-sm text-muted">
              Leading Google and Alphabet — organizing the world&apos;s information
              and making it universally accessible and useful.
            </p>
            <div className="mt-8 grid w-full grid-cols-2 gap-4 text-center">
              <div className="bg-white p-4">
                <p className="text-2xl font-light text-google-blue">20+</p>
                <p className="mt-1 text-xs text-muted">Years at Google</p>
              </div>
              <div className="bg-white p-4">
                <p className="text-2xl font-light text-google-green">2</p>
                <p className="mt-1 text-xs text-muted">Companies led</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <div
              key={area.title}
              className="border border-border bg-surface p-6 transition-shadow hover:shadow-md"
            >
              <h3 className={`text-lg font-medium ${area.accent}`}>
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
