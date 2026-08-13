import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHeader({
  eyebrow,
  title,
  intro,
  trail,
  meta,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  trail?: Crumb[];
  /** Right-hand slot: result counts, sort controls. */
  meta?: React.ReactNode;
}) {
  return (
    <header className="shelf border-t-0 bg-beige/40">
      <div className="mx-auto max-w-[88rem] px-5 py-10 lg:px-8 lg:py-14">
        {trail ? <Breadcrumbs trail={trail} /> : null}
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {eyebrow ? <p className="label text-ink/45">{eyebrow}</p> : null}
            <h1 className="mt-3 text-[2.25rem] leading-[1.02] sm:text-[3rem]">{title}</h1>
            {intro ? (
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink/65">{intro}</p>
            ) : null}
          </div>
          {meta ? <div className="shrink-0">{meta}</div> : null}
        </div>
      </div>
    </header>
  );
}
