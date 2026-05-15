const milestones = [
  {
    year: "1972",
    title: "Born in Madurai, India",
    description:
      "Grew up in Chennai, where he developed an early fascination with technology.",
    color: "bg-google-blue",
  },
  {
    year: "1993",
    title: "IIT Kharagpur",
    description:
      "Earned a degree in Metallurgical Engineering, winning the Institute Silver Medal.",
    color: "bg-google-red",
  },
  {
    year: "1995",
    title: "Stanford University",
    description: "Completed an M.S. in Material Sciences and Engineering.",
    color: "bg-google-yellow",
  },
  {
    year: "2002",
    title: "Wharton MBA",
    description:
      "Named a Siebel Scholar and Palmer Scholar at the Wharton School.",
    color: "bg-google-green",
  },
  {
    year: "2004",
    title: "Joined Google",
    description:
      "Led product management for Chrome, Chrome OS, and eventually Android.",
    color: "bg-google-blue",
  },
  {
    year: "2015",
    title: "CEO of Google",
    description:
      "Appointed CEO as Google reorganized under the new Alphabet structure.",
    color: "bg-google-red",
  },
  {
    year: "2019",
    title: "CEO of Alphabet",
    description:
      "Took the helm of Alphabet while continuing to lead Google.",
    color: "bg-google-green",
  },
];

export function Career() {
  return (
    <section id="career" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-light tracking-tight text-foreground">
          Career
        </h2>
        <p className="mt-2 text-muted">Key milestones along the way</p>

        <div className="mt-16 grid gap-x-16 gap-y-0 md:grid-cols-2">
          {milestones.map((item, index) => (
            <div
              key={item.year}
              className="relative flex gap-8 pb-12 last:pb-0"
            >
              {index < milestones.length - 1 && (
                <div className="absolute left-[11px] top-6 h-full w-px bg-border" />
              )}
              <div
                className={`relative z-10 mt-1.5 h-6 w-6 shrink-0 rounded-full ${item.color}`}
              />
              <div className="pb-2">
                <time className="text-sm font-medium text-google-blue">
                  {item.year}
                </time>
                <h3 className="mt-1 text-lg font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xl text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
