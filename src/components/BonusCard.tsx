import Image from "next/image";
import Link from "next/link";
import { BonusOffer } from "@/types/strapi";

interface Props {
  bonus: BonusOffer;
}

export const BonusCard = ({ bonus }: Props) => {
  const logoUrl = bonus.logo?.data?.attributes.url ?? "/next.svg";
  return (
    <div className="border border-gray-200 rounded-lg p-4 flex flex-col gap-4 shadow-sm bg-white">
      <div className="flex items-center gap-4">
        <Image
          src={logoUrl}
          alt={bonus.name}
          width={64}
          height={64}
          className="object-contain rounded"
        />
        <div>
          <h3 className="font-semibold text-lg">{bonus.name}</h3>
          <p className="text-sm text-gray-600">{bonus.bonusTitle}</p>
        </div>
      </div>
      <ul
        className="text-sm text-gray-600 list-disc pl-5"
        dangerouslySetInnerHTML={{ __html: bonus.bonusTerms }}
      />
      <Link
        href={bonus.affiliateUrl}
        target="_blank"
        rel="noopener"
        className="mt-auto inline-block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Claim Bonus
      </Link>
    </div>
  );
};
