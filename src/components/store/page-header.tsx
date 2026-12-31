import Image from "next/image";
import { bannerFocus } from "@/lib/banner-focus";

export function PageHeader({
  title,
  description,
  image,
  imageAlt,
}: {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}) {
  if (image) {
    return (
      <section className="relative h-[48svh] min-h-[340px] overflow-hidden sm:min-h-[380px]">
        <Image src={image} alt={imageAlt ?? title} fill priority fetchPriority="high" loading="eager" sizes="100vw" quality={84} style={{ objectPosition: bannerFocus(image) }} className="object-cover" />
        <div className="absolute inset-0 photo-scrim-bottom" />
        <div className="storefront-container relative flex h-full items-end pb-8 text-[var(--paper)] sm:pb-10">
          <div className="max-w-2xl">
            <h1 className="display-xl text-[var(--paper)]">{title}</h1>
            {description ? <p className="storefront-body-copy mt-3 max-w-xl text-[var(--paper)]/85">{description}</p> : null}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="mb-7 max-w-3xl sm:mb-9">
      <h1 className="display-xl">{title}</h1>
      {description ? <p className="storefront-body-copy mt-3 max-w-2xl text-[var(--muted)]">{description}</p> : null}
    </div>
  );
}
