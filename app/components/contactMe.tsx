import { person } from "../content";
import CopyEmail from "./copyEmail";

export default function ContactMe() {
  return (
    <section id="contact" className="canvas border-t border-edge">
      <div className="wrap py-20 lg:pt-28">
        <h2 className="section-title">Contact</h2>
        <p className="mt-5 max-w-[46ch] text-lg text-soft">
          Hiring for a machine learning or full-stack role, or have a project in mind? Send me an email.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5">
          <a
            href={`mailto:${person.email}`}
            className="text-link font-display text-[clamp(0.8125rem,5vw,3rem)] leading-tight"
          >
            {person.email}
          </a>
          <CopyEmail email={person.email} />
        </div>

        <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-lg">
          <li>
            <a href={person.phone.href} className="text-link">{person.phone.label}</a>
          </li>
          <li>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={person.github} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub
            </a>
          </li>
          <li className="text-soft">{person.location}</li>
        </ul>

        <footer className="mt-16 text-base text-soft">
          © {new Date().getFullYear()} {person.name}
        </footer>
      </div>
    </section>
  );
}
