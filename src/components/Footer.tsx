import { GoogleIcon } from "@/components/GoogleIcon";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div>
            <GoogleIcon className="h-10 w-10" />
            <p className="mt-4 max-w-sm text-sm text-muted">
              Sundar Pichai — CEO of Google and Alphabet. This is a portfolio
              website created for demonstration purposes.
            </p>
          </div>

          <div className="text-center md:text-right">
            <h3 className="text-sm font-medium text-foreground">Connect</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a
                  href="https://blog.google/authors/sundar-pichai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-google-blue"
                >
                  Google Blog
                </a>
              </li>
              <li>
                <a
                  href="https://abc.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-google-blue"
                >
                  Alphabet
                </a>
              </li>
              <li>
                <a
                  href="https://about.google/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-google-blue"
                >
                  About Google
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Portfolio. Not affiliated with Google or
            Alphabet.
          </p>
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-google-blue" />
            <span className="h-2 w-2 rounded-full bg-google-red" />
            <span className="h-2 w-2 rounded-full bg-google-yellow" />
            <span className="h-2 w-2 rounded-full bg-google-green" />
          </div>
        </div>
      </div>
    </footer>
  );
}
