import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui";
import { pluralize } from "@/lib/utils";
import type { Region } from "@/config/regions";

/** Image tile linking to the pre-filtered trip listing. */
export function RegionCard({
  region,
  tripCount,
  sizes = "(min-width: 1280px) 18vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw",
}: {
  region: Region;
  tripCount?: number;
  /** Override when the surrounding grid is not 1/2/3/5 columns. */
  sizes?: string;
}) {
  return (
    <Link
      href={`/trips?region=${region.slug}`}
      className="group relative block aspect-4/5 overflow-hidden rounded-2xl border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <Image
        src={region.heroImage}
        alt={region.name}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

      {typeof tripCount === "number" && tripCount > 0 && (
        <span className="absolute top-3 right-3 rounded-full border border-white/25 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          {tripCount} {pluralize(tripCount, "trip")}
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
          {region.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70 sm:text-sm">
          {region.description}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-gold uppercase">
          Explore
          <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
