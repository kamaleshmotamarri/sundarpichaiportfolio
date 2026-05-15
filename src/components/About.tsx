const highlights = [
  { label: "Born", value: "June 10, 1972 · Madurai, India" },
  { label: "Education", value: "IIT Kharagpur, Stanford, Wharton" },
  { label: "Joined Google", value: "2004" },
  { label: "CEO of Google", value: "2015 — present" },
  { label: "CEO of Alphabet", value: "2019 — present" },
];

export function About() {
  return (
    <section id="about" className="bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-light tracking-tight text-foreground">
          About
        </h2>
        <p className="mt-2 text-muted">A journey from Chennai to Silicon Valley</p>

        <div className="mt-12 grid gap-12 md:grid-cols-5">
          <div className="md:col-span-3">
            <p className="text-lg leading-relaxed text-foreground/90">
              Pichai Sundararajan, known as Sundar Pichai, is an Indian-American
              business executive who serves as the CEO of Google and its parent
              company, Alphabet Inc. He is known for his calm leadership style,
              product vision, and commitment to making technology useful for
              everyone.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Before becoming CEO, Sundar led product and engineering for some of
              Google&apos;s most important products — including Chrome, Chrome OS,
              and Android. He played a pivotal role in negotiating Google&apos;s
              deal with Mozilla and in the development of Google Drive and Gmail.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Under his leadership, Google has accelerated investments in
              artificial intelligence, cloud computing, and hardware, while
              maintaining its mission to organize the world&apos;s information and
              make it universally accessible.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="border border-border bg-white p-6 shadow-sm">
              <h3 className="text-sm font-medium text-foreground">At a glance</h3>
              <dl className="mt-6 space-y-5">
                {highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-medium tracking-wide text-google-blue uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm text-foreground">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
