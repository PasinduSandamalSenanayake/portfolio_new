import { certificates, skills } from "../content";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-edge bg-canvas">
      <div className="wrap py-20 lg:py-28">
        <h2 className="section-title">Skills</h2>
        <dl className="mt-10 divide-y divide-edge border-y border-edge">
          {skills.map((skill) => (
            <div key={skill.group} className="grid gap-x-10 gap-y-1 py-5 md:grid-cols-[16rem_1fr]">
              <dt className="font-semibold text-run-light">{skill.group}</dt>
              <dd className="text-lg leading-snug">{skill.items}</dd>
            </div>
          ))}
        </dl>

        <h2 className="section-title mt-24">Certificates</h2>
        <ul className="mt-10 divide-y divide-edge border-y border-edge">
          {certificates.map((certificate) => (
            <li
              key={certificate.href}
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-10 gap-y-1 py-5 md:grid-cols-[1fr_12rem_auto]"
            >
              <h3 className="col-span-2 font-sans text-lg leading-snug font-medium md:col-span-1">{certificate.title}</h3>
              <p className="text-soft">{certificate.issuer}</p>
              <a
                href={certificate.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${certificate.title} on Coursera`}
                className="text-link"
              >
                Verify
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
