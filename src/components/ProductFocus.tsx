const products = [
  {
    name: "Search",
    summary:
      "Keeping information useful as Search evolves from links and answers into more capable AI experiences.",
    color: "border-google-blue",
  },
  {
    name: "Gemini",
    summary:
      "Bringing multimodal AI into everyday work, learning, coding, creativity, and Google products.",
    color: "border-google-red",
  },
  {
    name: "Android",
    summary:
      "Supporting an open mobile ecosystem across phones, tablets, watches, cars, and connected devices.",
    color: "border-google-green",
  },
  {
    name: "Google Cloud",
    summary:
      "Helping organizations build, analyze, secure, and deploy with enterprise-grade infrastructure and AI.",
    color: "border-google-yellow",
  },
];

const principles = [
  "Helpful by default",
  "Responsible at scale",
  "Open where it matters",
  "Useful for everyone",
];

export function ProductFocus() {
  return (
    <section id="products" className="bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-google-blue uppercase">
            Product focus
          </p>
          <h2 className="mt-3 text-3xl font-light tracking-tight text-foreground md:text-4xl">
            Building products that feel simple at global scale
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Sundar&apos;s leadership has centered on turning deep technical work
            into everyday tools: fast browsers, open platforms, AI assistants,
            reliable cloud systems, and information products that meet people
            where they are.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.name}
              className={`border-t-4 ${product.color} bg-white p-6 shadow-sm transition-shadow hover:shadow-md`}
            >
              <h3 className="text-xl font-normal text-foreground">
                {product.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {product.summary}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, index) => (
            <div
              key={principle}
              className="flex items-center gap-3 border border-border bg-white px-4 py-3"
            >
              <span
                className={`h-3 w-3 rounded-full ${
                  [
                    "bg-google-blue",
                    "bg-google-red",
                    "bg-google-yellow",
                    "bg-google-green",
                  ][index]
                }`}
              />
              <span className="text-sm font-medium text-foreground">
                {principle}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
