import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

type Block = { type: string; text?: string; items?: string[] };

export function generateStaticParams() {
  return site.blog.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = site.blog.find((p) => p.slug === slug);
  if (!post) return { title: "Blog | Limon Ruhu" };
  return {
    title: `${post.title} | Limon Ruhu`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.dateISO,
      images: [{ url: post.cover, width: 1200, height: 675 }],
      locale: "tr_TR",
    },
  };
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i} className="mt-10 mb-3 text-2xl font-black text-ink">{b.text}</h2>;
    case "p":
      return <p key={i} className="mb-4 text-ink/85 leading-relaxed text-[17px]">{b.text}</p>;
    case "ul":
      return (
        <ul key={i} className="mb-5 space-y-2 pl-1">
          {b.items?.map((it, j) => (
            <li key={j} className="flex gap-3 text-ink/85 leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="mb-5 space-y-2.5">
          {b.items?.map((it, j) => (
            <li key={j} className="flex gap-3 text-ink/85 leading-relaxed">
              <span className="shrink-0 w-6 h-6 rounded-full bg-brand text-white text-sm font-bold flex items-center justify-center">{j + 1}</span>
              <span className="pt-0.5">{it}</span>
            </li>
          ))}
        </ol>
      );
    case "tip":
      return (
        <div key={i} className="my-6 rounded-2xl border-l-4 border-brand bg-brand/5 p-4 flex gap-3">
          <span className="text-xl">💡</span>
          <p className="text-ink/85 leading-relaxed">{b.text}</p>
        </div>
      );
    default:
      return null;
  }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = site.blog.find((p) => p.slug === slug);
  if (!post) notFound();

  const blocks = (post.content ?? []) as unknown as Block[];
  const related = site.blog.filter((p) => p.slug !== slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `https://www.limonruhu.com.tr${post.cover}`,
    datePublished: post.dateISO,
    author: { "@type": "Organization", name: site.brand.company },
    publisher: {
      "@type": "Organization",
      name: site.brand.name,
      logo: { "@type": "ImageObject", url: "https://www.limonruhu.com.tr/images/logo.png" },
    },
    mainEntityOfPage: `https://www.limonruhu.com.tr/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <PageHero title={post.title} subtitle={`${post.date} • ${post.readTime}`} />
      <article className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-4">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8">
            <Image src={post.cover} alt={post.title} fill priority className="object-cover" sizes="(max-width:768px) 100vw, 768px" />
          </div>

          <p className="text-lg font-medium text-ink mb-6">{post.excerpt}</p>
          <div>{blocks.map(renderBlock)}</div>

          {/* Satın al çağrısı */}
          <div className="mt-10 rounded-3xl bg-sky-gradient p-6 sm:p-8 text-center">
            <h3 className="text-xl font-black text-ink">Bu lekelere son verin</h3>
            <p className="mt-1 text-muted">Limon Ruhu ile tek üründe detaylı temizlik.</p>
            <Link href={site.satinAl.href} className="mt-4 inline-block rounded-full bg-brand text-white font-bold px-7 py-3.5 shadow-brand hover:bg-brand-dark transition">
              {site.satinAl.label}
            </Link>
          </div>

          <Link href="/blog" className="mt-10 inline-block text-brand font-semibold hover:text-brand-dark transition">
            ← Tüm Yazılar
          </Link>
        </div>

        {/* İlgili yazılar */}
        {related.length > 0 && (
          <div className="mx-auto max-w-3xl px-4 mt-12">
            <h3 className="text-lg font-black text-ink mb-4">İlginizi Çekebilir</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {related.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl border border-sky-deep/40 overflow-hidden hover:shadow-soft transition">
                  <div className="relative aspect-[16/9]">
                    <Image src={p.cover} alt={p.title} fill className="object-cover group-hover:scale-105 transition" sizes="(max-width:768px) 100vw, 50vw" />
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-muted">{p.date}</div>
                    <h4 className="mt-1 font-bold text-ink group-hover:text-brand transition leading-snug">{p.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
