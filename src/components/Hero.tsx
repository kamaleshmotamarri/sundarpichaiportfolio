import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="order-2 md:order-1">
          <p className="mb-3 text-sm font-medium tracking-wide text-google-blue uppercase">
            CEO · Google & Alphabet
          </p>
          <h1 className="text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Sundar Pichai
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Building technology that helps billions of people access information,
            connect, and create — with a focus on AI, accessibility, and the
            open web.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#about"
              className="inline-flex h-11 items-center rounded-full bg-google-blue px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Learn more
            </a>
            <a
              href="#career"
              className="inline-flex h-11 items-center rounded-full border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              View career
            </a>
          </div>
          <div className="mt-10 grid max-w-lg grid-cols-3 border-y border-border py-5">
            <div>
              <p className="text-2xl font-light text-google-blue">2015</p>
              <p className="mt-1 text-xs text-muted">Google CEO</p>
            </div>
            <div className="border-x border-border px-5">
              <p className="text-2xl font-light text-google-red">2019</p>
              <p className="mt-1 text-xs text-muted">Alphabet CEO</p>
            </div>
            <div className="pl-5">
              <p className="text-2xl font-light text-google-green">20+</p>
              <p className="mt-1 text-xs text-muted">Years at Google</p>
            </div>
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2">
          <div className="relative">
            <Image
              src="/sundar-pichai.png"
              alt="Sundar Pichai"
              width={400}
              height={400}
              className="relative rounded-3xl object-cover shadow-lg"
              priority
            />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl gap-1 px-6 pb-12">
        <span className="h-1 flex-1 rounded-full bg-google-blue" />
        <span className="h-1 flex-1 rounded-full bg-google-red" />
        <span className="h-1 flex-1 rounded-full bg-google-yellow" />
        <span className="h-1 flex-1 rounded-full bg-google-green" />
      </div>
    </section>
  );
}
