import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { UseCases } from "@/components/UseCases";
import { HowToUse } from "@/components/HowToUse";

export const metadata: Metadata = {
  title: "Nerede Kullanılır? | Limon Ruhu",
  description: "Limon Ruhu detaylı temizlik ilacının kullanım alanları: halı, koltuk, banyo, araç içi, beyaz eşya, kumaş ve daha fazlası.",
};

export default function NeredeKullanilir() {
  return (
    <>
      <PageHero
        title="Nerede Kullanılır?"
        subtitle="Tek üründe çok yüzeyli temizlik. Limon Ruhu'nun çözdüğü alanlar ve doğru kullanım."
      />
      <UseCases />
      <HowToUse />
    </>
  );
}
