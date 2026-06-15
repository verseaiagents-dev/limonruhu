import Link from "next/link";
import { site } from "@/content/site";
import { Icons } from "./Icons";

export function CategoryStrip() {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {site.categories.map((c) => {
            const Icon = Icons[c.icon] ?? Icons.shield;
            return (
              <Link
                key={c.title}
                href="/nerede-kullanilir"
                className="group flex flex-col items-center text-center gap-2"
              >
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand/10 text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white transition shadow-sm">
                  <Icon className="w-8 h-8" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-ink/80">{c.title}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
