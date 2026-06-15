import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog | Limon Ruhu",
  description: "Temizlik ipuçları, leke rehberleri ve Limon Ruhu kullanım önerileri.",
};

export default function Blog() {
  return (
    <>
      <PageHero title="Blog" subtitle="Temizlik ipuçları, leke rehberleri ve pratik öneriler." />
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {site.blog.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl overflow-hidden border border-sky-deep/40 hover:shadow-soft transition bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={post.cover} alt={post.title} fill className="object-cover group-hover:scale-105 transition" sizes="(max-width:768px) 100vw, 33vw" />
              </div>
              <div className="p-5">
                <div className="text-xs text-muted">{post.date}</div>
                <h3 className="mt-1 font-bold text-lg text-ink group-hover:text-brand transition">{post.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{post.excerpt}</p>
                <span className="mt-3 inline-block text-brand font-semibold text-sm">Devamını Oku →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
