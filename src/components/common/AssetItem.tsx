import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export type ShopItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageSrc: string;
  category?: string;
};

const formatter = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
});

const AssetItem = ({ item }: { item: ShopItem }) => {
  const t = useTranslations("Common");

  return (
    <Link
      href={`/products/${item.id}`}
      className="block border-xl bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-1 transition group"
    >
      <Image
        src={item.imageSrc}
        alt="desc"
        unoptimized
        width={800}
        height={600}
        className="aspect-[16/9] group-hover:scale-[1.02] transition"
      />
      <div className="p-5">
        <p className="font-bold">{item.name}</p>
        <p className="text-gray-400 text-sm mt-1">{item.description}</p>
        <p className="text-primary font-extrabold mt-4">
          {formatter.format(item.price)}
        </p>
        <button className="bg-primary w-full rounded-lg mt-3 py-1 text-white font-semibold">
          {t("download")}
        </button>
      </div>
    </Link>
  );
};

export default AssetItem;
