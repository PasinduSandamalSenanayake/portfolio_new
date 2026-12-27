import Image from "next/image";
import { thesis } from "../content";
import NodeIcon from "./nodeIcon";

export default function Thesis() {
  return (
    <section id="thesis" className="border-t border-edge bg-panel">
      <div className="wrap py-20 lg:py-28">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div>
            <h2 className="section-title">{thesis.title}</h2>
            <p className="mt-5 max-w-[56ch] text-lg text-soft">{thesis.summary}</p>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {thesis.results.map((result) => (
                <div key={result.label} className="flex flex-col-reverse">
                  <dt className="text-soft">{result.label}</dt>
                  <dd className="font-display text-[clamp(2.375rem,14vw,3rem)] leading-tight font-bold">{result.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Image
            {...thesis.image}
            alt={thesis.image.alt}
            sizes="(min-width: 1024px) 24rem, 80vw"
            className="mx-auto w-full max-w-[22rem]"
          />
        </div>

        <h3 className="mt-20 text-3xl leading-tight font-bold">From the field to a farmer&apos;s phone</h3>
        <ol className="chain mt-10">
          {thesis.steps.map((step) => (
            <li key={step.title}>
              <span className="node">
                <NodeIcon name={step.icon} />
              </span>
              <div className="lg:mt-5">
                <h4 className="text-lg font-semibold">{step.title}</h4>
                <p className="mt-1 text-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-soft">App built with {thesis.stack}.</p>
      </div>
    </section>
  );
}
