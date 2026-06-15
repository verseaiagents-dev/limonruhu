import Image from "next/image";
import { site } from "@/content/site";

/**
 * Limon Ruhu marka logosu (gerçek görsel).
 * Değiştirmek için: public/images/logo.png dosyasını güncelle.
 */
export function Logo({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt={`${site.brand.name} logo`}
      width={790}
      height={824}
      priority
      className={className}
    />
  );
}
