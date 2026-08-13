/**
 * Four claims we can actually stand behind. No percentages, no badges, no
 * "100% authentic" — every line here has to survive a customer asking
 * "prove it" over WhatsApp.
 */
const points = [
  {
    title: "Products we stock ourselves",
    body: "We buy from suppliers we can name, and we hold the stock we sell.",
  },
  {
    title: "Delivered to your door",
    body: "Order from home. We tell you the delivery window before you confirm.",
  },
  {
    title: "Help choosing",
    body: "Message us about your cat and we'll tell you what we'd feed ours.",
  },
  {
    title: "Pay on delivery",
    body: "Cash when it arrives. No card details, no advance payment.",
  },
];

export function TrustBar() {
  return (
    <section aria-label="Why buy from OREO" className="shelf bg-beige/45">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <ul className="grid divide-y divide-ink/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {points.map((point) => (
            <li
              key={point.title}
              className="py-7 sm:border-t sm:border-ink/10 lg:border-t-0 lg:py-9 lg:pr-8 lg:not-first:border-l lg:not-first:border-ink/10 lg:not-first:pl-8"
            >
              <h3 className="text-[0.9375rem] font-bold tracking-[-0.01em]">
                {point.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{point.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
