const stats = [
  { value: "6", label: "major product ecosystems", color: "text-google-blue" },
  { value: "AI", label: "as a company-wide platform shift", color: "text-google-red" },
  { value: "2004", label: "year Sundar joined Google", color: "text-google-green" },
];

const initiatives = [
  {
    title: "Responsible AI",
    body: "Advancing capable models while investing in safety evaluations, product guardrails, and broad access.",
  },
  {
    title: "Access and inclusion",
    body: "Expanding language support, accessibility features, affordable devices, and tools for more communities.",
  },
  {
    title: "Climate work",
    body: "Pushing Google infrastructure toward cleaner energy, efficient computing, and lower-impact operations.",
  },
];

export function Impact() {
  return (
    <section id="impact" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-medium tracking-wide text-google-green uppercase">
              Impact
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-foreground md:text-4xl">
              A leadership style built around patience, clarity, and reach
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              The work spans research, consumer products, enterprise platforms,
              hardware, education, sustainability, and policy. The common thread
              is making advanced technology more useful without making it feel
              complicated.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="border border-border bg-surface p-6">
                <p className={`text-4xl font-light ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {initiatives.map((initiative) => (
            <article key={initiative.title} className="border border-border p-6">
              <h3 className="text-lg font-medium text-foreground">
                {initiative.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {initiative.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
