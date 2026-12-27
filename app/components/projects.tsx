import Image from "next/image";
import { automation, otherProjects, products } from "../content";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-edge bg-canvas">
      <div className="wrap py-20 lg:py-28">
        <h2 className="section-title">Projects</h2>

        <article id="automation" className="mt-10 scroll-mt-20">
          <div className="grid gap-x-16 gap-y-3 lg:grid-cols-[22rem_minmax(0,1fr)]">
            <h3 className="text-3xl leading-tight font-bold">{automation.name}</h3>
            <div>
              <p className="max-w-[64ch] text-lg">{automation.body}</p>
              <p className="mt-2 text-soft">{automation.stack}</p>
            </div>
          </div>
          {/* No frame: the image has the page's own background colour */}
          <a
            href={automation.image.src}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 block"
          >
            <Image {...automation.image} alt={automation.image.alt} sizes="(min-width: 1280px) 76rem, 100vw" className="-mx-5 h-auto w-[calc(100%+2.5rem)] max-w-none sm:mx-0 sm:w-full" />
            <span className="text-link mt-2 inline-block">View the workflow full size</span>
          </a>
        </article>

        <div id="products" className="mt-16 grid scroll-mt-24 gap-6 lg:grid-cols-2">
          {products.map((product) => (
            <article key={product.name} className="overflow-hidden rounded-xl border border-edge bg-panel">
              <a
                href={product.link.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="grid aspect-[16/10] items-center overflow-hidden bg-node"
              >
                <Image
                  {...product.image}
                  alt=""
                  sizes="(min-width: 1024px) 37rem, 95vw"
                  className={product.name === "Promodoor" ? "w-full px-6" : "size-full object-cover object-top"}
                />
              </a>
              <div className="p-5 sm:p-8">
                <h3 className="text-3xl leading-tight font-bold">{product.name}</h3>
                <p className="mt-3 max-w-[52ch]">{product.body}</p>
                <p className="mt-2 text-soft">{product.stack}</p>
                <a href={product.link.href} target="_blank" rel="noopener noreferrer" className="text-link mt-5 inline-block">
                  Visit {product.link.label}
                </a>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-20 text-2xl font-bold">More projects</h3>
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          {otherProjects.map((project) => (
            <article
              key={project.name}
              className="grid grid-cols-[clamp(4.5rem,24vw,8.5rem)_minmax(0,1fr)] items-start gap-4 sm:items-center sm:gap-6"
            >
              <div className="grid aspect-square place-items-center overflow-hidden rounded-xl border border-edge bg-node p-2">
                <Image {...project.image} alt="" sizes="9rem" className="max-h-full w-auto object-contain" />
              </div>
              <div>
                <h4 className="text-lg leading-tight font-semibold">{project.name}</h4>
                <p className="mt-1.5 leading-snug">{project.body}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-snug text-soft">{project.stack}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
