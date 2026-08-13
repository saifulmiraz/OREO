import Link from "next/link";
import { getJournalPosts } from "@/lib/data/catalog";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export async function Journal() {
  const posts = await getJournalPosts(3);

  return (
    <section className="shelf">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Journal"
          title="Questions cat owners actually ask."
          link={{ label: "All articles", href: "/blog" }}
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-bowl bg-ink/10 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 60} className="bg-cream">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-beige/50 lg:p-9"
              >
                <p className="label text-orange">{post.category}</p>
                <h3 className="mt-4 text-xl leading-tight tracking-[-0.03em]">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{post.excerpt}</p>
                <p className="tabular mt-auto pt-8 text-xs text-ink/45">
                  {post.readingMinutes} min read
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
