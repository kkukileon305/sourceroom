import React from "react";
import { redirect } from "next/navigation";
import Thumbnails from "@/components/products/ProductDetail/Thumbnails";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export type ImageData = {
  id: number;
  imageSrc: string;
};

type ShopItemDetail = {
  id: number;
  name: string;
  description: string;
  detailDescription: string;
  price: number;
  images: ImageData[];
  advantages: { id: number; content: string }[];
};

async function fakeApi(id: number, locale: string): Promise<ShopItemDetail> {
  await wait(1000);

  return {
    id: id,
    name: "대시보드 UI 12종 세트",
    description:
      "심플하고 깔끔한 대시보드 디자인 템플릿입니다. 다양한 데이터 시각화와 사용자 인터페이스를 포함하고 있어 관리자 페이지나 데이터 중심의 애플리케이션 제작에 최적화되어 있습니다.",
    price: 3000,
    advantages: [
      {
        id: 1,
        content: "12가지 다양한 대시보드 디자인",
      },
      {
        id: 2,
        content: "반응형 레이아웃 지원",
      },
      {
        id: 3,
        content: "커스터마이징 가능한 컴포넌트",
      },
      {
        id: 4,
        content: "데이터 시각화 차트 포함",
      },
      {
        id: 5,
        content: "다크/라이트 모드 지원",
      },
    ],
    detailDescription:
      "이 UI 키트는 현대적이고 전문적인 대시보드를 제작하고자 하는 디자이너와 개발자를 위해 제작되었습니다. 각각의 컴포넌트는 세심하게 디자인되었으며, 실제 프로젝트에 바로 적용할 수 있도록 최적화되어 있습니다.",
    images: [
      {
        id: 1,
        imageSrc:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
      },
      {
        id: 2,
        imageSrc:
          "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=800&auto=format&fit=crop&q=60",
      },
      {
        id: 3,
        imageSrc:
          "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=800&auto=format&fit=crop&q=60",
      },
    ],
  };
}

const formatter = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
});

const Page = async ({
  params,
}: {
  params: Promise<{
    productId: string;
    locale: string;
  }>;
}) => {
  const t = await getTranslations("ProductDetailPage");
  const tUtils = await getTranslations("Common");

  const { locale, productId } = await params;

  if (isNaN(Number(productId))) redirect("/");

  // FETCH product with productId, locale
  const {
    images,
    name,
    detailDescription,
    description,
    advantages,
    price,
    id,
  } = await fakeApi(Number(productId), locale);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-[calc(100%-332px)]">
          <Thumbnails images={images} />
        </div>
        <div className="w-full md:w-[300px] flex flex-col gap-8">
          <p className="font-bold text-3xl">{name}</p>
          <p className="font-bold text-3xl text-primary">
            {formatter.format(price)}
          </p>
          <p className="text-gray-600">{description}</p>

          <ul className="flex flex-col gap-4">
            {advantages.map((advantage) => (
              <li
                className="before:content-['✓'] before:text-[#007AFF] before:font-bold flex gap-2"
                key={advantage.id}
              >
                {advantage.content}
              </li>
            ))}
          </ul>
          <Link
            href={`/login`}
            className="flex justify-center w-full rounded-lg font-bold text-white bg-primary py-4 transition hover:bg-primary-purple"
          >
            {tUtils("download")}
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <p className="font-bold text-2xl">{t("detail")}</p>
        <p className="text-gray-500 mt-4 text-md">{detailDescription}</p>
      </div>
    </div>
  );
};

export default Page;
