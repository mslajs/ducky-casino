import Image from "next/image";
import Link from "next/link";
import { Guide } from "@/types/strapi";

interface Props {
  guide: Guide;
}

export const GuideCard = ({ guide }: Props) => {
  const coverUrl = guide.coverImage?.data?.attributes.url ?? "/next.svg";
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group block rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
    >
      <Image
        src={coverUrl}
        alt={guide.title}
        width={400}
        height={250}
        className="h-48 w-full object-cover group-hover:scale-105 transition-transform"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 group-hover:text-blue-600">
          {guide.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-3">{guide.excerpt}</p>
      </div>
    </Link>
  );
};
