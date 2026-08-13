import Link from "next/link";

/**
 * An empty screen is an invitation to act, so every one of these ends in a
 * link that does something.
 */
export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="rounded-bowl border border-dashed border-ink/20 bg-beige/35 px-6 py-16 text-center">
      <h2 className="text-2xl tracking-[-0.03em]">{title}</h2>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink/60">{body}</p>
      {action ? (
        <Link href={action.href} className="btn btn-primary mt-8">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
