import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";

/** Ana sayfa blog şeridi — görsele tıklayınca ilgili yazıya gider. */
export function BlogTeaser() {
  const posts = site.blog.slice(0, 3);
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-brand font-bold text-sm uppercase tracking-wider">Blog & İpuçları</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-ink">Temizlik Rehberleri</h2>
          </div>
          <Link href="/blog" className="hidden sm:inline-block rounded-full border border-sky-deep px-5 py-2.5 font-semibold text-ink hover:border-brand hover:text-brand transition">
            Tüm Yazılar
          </Link>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group relative rounded-2xl overflow-hidden shadow-soft block"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={post.cover}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-[11px] text-white/80">{post.date}</div>
                <h3 className="mt-1 text-white font-bold leading-snug group-hover:underline">{post.title}</h3>
                <span className="mt-2 inline-block text-lemon font-semibold text-sm">Devamını Oku →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 sm:hidden text-center">
          <Link href="/blog" className="inline-block rounded-full border border-sky-deep px-6 py-3 font-semibold text-ink">
            Tüm Yazılar
          </Link>
        </div>
      </div>
    </section>
  );
}
