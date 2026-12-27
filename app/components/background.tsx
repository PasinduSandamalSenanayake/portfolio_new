import { education, experience } from "../content";

export default function Background() {
  return (
    <section id="background" className="border-t border-edge bg-panel">
      <div className="wrap grid gap-x-20 gap-y-16 py-20 lg:grid-cols-2 lg:py-28">
        <History title="Experience" entries={experience} />
        <History title="Education" entries={education} />
      </div>
    </section>
  );
}

type Entry = { title: string; place?: string; years: string; detail: string };

function History({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div>
      <h2 className="section-title">{title}</h2>
      <ul className="mt-10 space-y-10 border-l-2 border-wire pl-7">
        {entries.map((entry) => (
          <li key={entry.title} className="relative">
            <span className="port top-1.5 -left-9" aria-hidden="true" />
            <p className="font-semibold text-run-light">{entry.years}</p>
            <h3 className="mt-1 text-2xl leading-tight font-bold">{entry.title}</h3>
            {entry.place && <p className="mt-1.5">{entry.place}</p>}
            <p className="mt-1 max-w-[52ch] text-soft">{entry.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
