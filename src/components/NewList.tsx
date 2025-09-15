import React, { Suspense } from "react";
import AssetItem, { ShopItem } from "@/components/common/AssetItem";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const NewList = async () => {
  await wait(1000);

  const lists: ShopItem[] = [
    {
      id: 1,
      name: "대시보드 UI 12종 세트",
      description: "심플하고 깔끔한 대시보드 디자인 템플릿입니다.",
      price: 3000,
      imageSrc:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      name: "모바일 앱 UI 키트",
      description: "모던한 모바일 앱을 위한 UI 컴포넌트 모음입니다.",
      price: 4500,
      imageSrc:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      name: "워드프레스용 디자인 템플릿",
      description: "인스타그램과 페이스북을 위한 소셜 미디어 템플릿입니다.",
      price: 2500,
      imageSrc:
        "https://images.unsplash.com/photo-1607706189992-eae578626c86?w=800&auto=format&fit=crop&q=60",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {lists.map((item) => (
        <AssetItem item={item} key={item.id} />
      ))}
    </div>
  );
};

const NewListWithSuspense = () => {
  return (
    <Suspense
      fallback={
        <div className="h-[200px] bg-gray-200 animate-pulse rounded-xl"></div>
      }
    >
      <NewList />
    </Suspense>
  );
};

export default NewListWithSuspense;
