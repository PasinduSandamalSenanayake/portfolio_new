import { person } from "../content";

const links = [
  { href: "#thesis", label: "Thesis", show: "hidden md:block" },
  { href: "#projects", label: "Projects", show: "block" },
  { href: "#background", label: "Background", show: "hidden md:block" },
  { href: "#contact", label: "Contact", show: "hidden min-[375px]:block" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-edge bg-panel">
      <div className="wrap flex h-16 items-center justify-between gap-2 min-[375px]:gap-3">
        <a href="#top" className="py-2 font-display text-xl font-bold max-[320px]:text-lg">
          {person.shortName}
        </a>
        {/* Grouped like the Editor / Executions tabs in n8n */}
        <nav aria-label="Main" className="rounded-lg bg-node p-1">
          <ul className="flex">
            {links.map((link) => (
              <li key={link.href} className={link.show}>
                <a
                  href={link.href}
                  className="block rounded-md px-2.5 py-1.5 max-[320px]:px-1.5 text-[0.9375rem] font-semibold transition-colors hover:bg-canvas sm:px-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={person.cv.href}
          download={person.cv.filename}
          className="button button-plain min-h-10 px-3 py-1 max-[320px]:px-2 text-[0.9375rem] sm:px-4"
        >
          <span className="md:hidden">CV</span>
          <span className="hidden md:inline">Download CV</span>
        </a>
      </div>
    </header>
  );
}
