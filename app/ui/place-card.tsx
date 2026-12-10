import * as motion from "motion/react-client";
import Image from "next/image";
import Link from "next/link";
import type { Place } from "@/app/types";

export default function PlaceCard({ place }: { place: Place }) {
  const imageSrc = place.imageUrl
    ? `/api/proxy/${place.imageUrl}`
    : "/placeholder.png";

  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -8,
        boxShadow: "0 25px 50px -12px oklch(86.8% 0.007 39.5)",
      }}
      whileFocus={{
        scale: 1.05,
        y: -8,
        boxShadow: "0 25px 50px -12px oklch(86.8% 0.007 39.5)",
      }}
      transition={{ type: "spring", duration: 0.3, bounce: 0.3 }}
      className="flex h-fit w-48 cursor-pointer flex-col overflow-clip rounded-lg border border-taupe-200 bg-taupe-100 shadow-2xl shadow-transparent transition-shadow"
    >
      <Link href={`/places/${place.kakaoPlaceId}`} className="focus-within:">
        <Image
          src={imageSrc}
          alt={place.name}
          loading="eager"
          height={192}
          width={192}
        />
        <div className="flex h-full w-full flex-col px-2 py-1">
          <h3 className="w-full truncate text-lg font-medium">{place.name}</h3>
          <p className="w-full truncate text-sm">{place.region}</p>
        </div>
      </Link>
    </motion.div>
  );
}
