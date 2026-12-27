import Image from "next/image";
import { person } from "../content";
import CvDialog from "./cvDialog";
import NodeIcon, { type IconName } from "./nodeIcon";

const routes: { label: string; detail: string; href: string; icon: IconName }[] = [
  { label: "Machine learning", detail: "Paddy disease thesis", href: "#thesis", icon: "model" },
  { label: "Web and mobile", detail: "Two live products", href: "#products", icon: "apps" },
  { label: "Automation", detail: "Email routing in n8n", href: "#automation", icon: "flow" },
];

const across = ["M0 50C55 50 45 16.7 100 16.7", "M0 50H100", "M0 50C55 50 45 83.3 100 83.3"];
const down = ["M50 0C50 55 16.7 45 16.7 100", "M50 0V100", "M50 0C50 55 83.3 45 83.3 100"];

export default function Profile() {
  return (
    <section id="top" className="canvas">
      <div className="wrap grid items-center gap-x-14 gap-y-14 pt-12 pb-20 lg:min-h-[44rem] lg:grid-cols-[minmax(0,1fr)_auto] lg:py-16">
        <div>
          <h1 className="text-[clamp(2.25rem,11.5vw,4rem)] lg:text-[clamp(3rem,4.9vw,4.5rem)] leading-[1.02] font-bold">{person.name}</h1>
          <p className="mt-6 max-w-[30ch] text-2xl leading-snug font-medium">{person.lead}</p>
          <p className="mt-4 max-w-[46ch] text-soft">{person.status}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CvDialog />
            <a href={`mailto:${person.email}`} className="button button-plain">
              Email me
            </a>
          </div>
        </div>

        {/* The portrait is the trigger node; its three wires lead to the work */}
        <div className="mx-auto w-full max-w-[24rem] lg:flex lg:w-auto lg:max-w-none">
          <div className="relative mx-auto w-[min(100%,18rem)] lg:mx-0 lg:w-72 xl:w-[21rem]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-l-[5rem] rounded-r-2xl bg-run">
              <Image
                src="/new_image.png"
                alt={person.name}
                fill
                preload
                sizes="24rem"
                className="object-cover object-bottom"
              />
            </div>
            <span className="port -bottom-[7px] left-1/2 -translate-x-1/2 lg:top-1/2 lg:-right-[7px] lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2" />
          </div>

          <Wires paths={down} className="h-16 w-full lg:hidden" />
          <Wires paths={across} className="hidden h-auto w-20 lg:block xl:w-28" />

          <ul className="grid grid-cols-3 lg:grid-cols-1 lg:grid-rows-3">
            {routes.map((route) => (
              <li key={route.href} className="flex justify-center pb-16 lg:items-center lg:justify-start lg:pb-0">
                <a href={route.href} className="relative">
                  <span className="node">
                    <NodeIcon name={route.icon} />
                  </span>
                  <span className="absolute top-full left-1/2 mt-2 w-[min(6.75rem,28vw)] -translate-x-1/2 text-center text-[0.9375rem] max-[360px]:text-[0.8125rem] leading-tight font-semibold lg:top-1/2 lg:left-full lg:mt-0 lg:ml-3 lg:w-[7rem] lg:translate-x-0 lg:-translate-y-1/2 lg:text-left">
                    {route.label}
                    <span className="mt-1 block text-sm leading-tight font-normal max-[360px]:text-[0.8125rem] text-soft">{route.detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden w-[7.75rem] lg:block" />
        </div>
      </div>
    </section>
  );
}

function Wires({ paths, className }: { paths: string[]; className: string }) {
  return (
    <svg className={`wires ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((path) => (
        <path key={path} d={path} />
      ))}
      {paths.map((path, index) => (
        <path key={path} d={path} className="pulse" style={{ animationDelay: `${index * -1.1}s` }} />
      ))}
    </svg>
  );
}
