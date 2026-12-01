import type { ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

export type InformationItem = { title: string; description: string; icon: LucideIcon };

type HeroProps = { title: string; description: string; image: string; children?: ReactNode };

export function PageHero({ title, description, image, children }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <div className="absolute inset-0 -z-10 lg:left-[32%]">
        <img src={image} alt="" className="size-full object-cover object-center" />
        <div className="absolute inset-0 bg-brand-950/70 lg:bg-transparent lg:bg-linear-to-r lg:from-brand-950 lg:via-brand-950/35 lg:to-brand-950/10" />
      </div>
      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        <div className="max-w-xl lg:w-[49%]">
          <span aria-hidden="true" className="mb-5 block h-1 w-14 bg-accent-500" />
          <h1 className="text-4xl font-extrabold leading-tight tracking-[-0.045em] sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-blue-100 sm:text-base">{description}</p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function PageLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link to={to} className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold transition ${light ? "bg-white text-brand-900 hover:bg-brand-100" : "bg-brand-600 text-white hover:bg-brand-700"}`}>
      {children}<ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

export function ProcessTimeline({ title, id, items, image }: { title: string; id: string; items: InformationItem[]; image?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={image ? "bg-brand-50" : "bg-white"}>
      <div className={`container-page py-12 sm:py-16 ${image ? "grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16" : ""}`}>
        <div>
          <h2 id={`${id}-title`} className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">{title}</h2>
          {image && <img src={image} alt="" loading="lazy" className="mt-5 aspect-[2.2] w-full border-l-4 border-accent-500 object-cover lg:aspect-[4/3]" />}
        </div>
        <ol className={image ? "process-rail" : "process-rail mt-8 process-rail-horizontal"}>
          {items.map(({ title: item, description, icon: Icon }, index) => (
            <li key={item} className="process-step">
              <span className="process-marker tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <Icon aria-hidden="true" className="mb-2 hidden size-6 text-brand-600 lg:block" />
                <h3 className="font-extrabold text-brand-950 sm:text-lg">{item}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FeatureList({ title, id, items, dark = false }: { title: string; id: string; items: InformationItem[]; dark?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={dark ? "bg-brand-950 text-white" : "bg-white text-brand-950"}>
      <div className="container-page grid gap-6 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <div>
          <span aria-hidden="true" className="mb-4 block h-1 w-10 bg-accent-500" />
          <h2 id={`${id}-title`} className="max-w-sm text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{title}</h2>
        </div>
        <ul className={`divide-y border-y ${dark ? "divide-white/20 border-white/20" : "divide-brand-100 border-brand-100"}`}>
          {items.map(({ title: item, description, icon: Icon }) => (
            <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-1 py-4 sm:grid-cols-[auto_0.9fr_1.1fr] sm:items-center">
              <Icon aria-hidden="true" className={`size-5 ${dark ? "text-brand-300" : "text-brand-600"}`} />
              <h3 className="text-sm font-extrabold sm:text-base">{item}</h3>
              <p className={`col-start-2 text-sm leading-relaxed sm:col-start-auto ${dark ? "text-blue-100" : "text-slate-600"}`}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PageCallout({ title, description, to, action }: { title: string; description: string; to: string; action: string }) {
  return (
    <section className="border-y border-brand-100 bg-brand-50">
      <div className="container-page flex flex-wrap items-center justify-between gap-5 py-7 sm:py-10">
        <div><h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">{title}</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p></div>
        <PageLink to={to}>{action}</PageLink>
      </div>
    </section>
  );
}
