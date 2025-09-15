import React, { useEffect, useRef, useState } from "react";
import AssetItem, { ShopItem } from "@/components/common/AssetItem";
import { FilterOptions } from "@/app/[locale]/products/page";
import { useLocale } from "next-intl";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const fakeLists: ShopItem[] = [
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
    description: "모바일 환경에 최적화된 UI 키트입니다.",
    price: 4500,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    name: "이커머스 UI 패키지",
    description: "온라인 쇼핑몰 전용 UI 패키지입니다.",
    price: 5000,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 4,
    name: "관리자 페이지 템플릿",
    description: "관리자 페이지에 적합한 UI 구성입니다.",
    price: 3500,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 5,
    name: "포트폴리오 웹 UI",
    description: "개인 포트폴리오 제작을 위한 깔끔한 UI 템플릿.",
    price: 2800,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 6,
    name: "블로그 테마 세트",
    description: "다양한 블로그 레이아웃과 구성 제공.",
    price: 3200,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 7,
    name: "뉴스 웹사이트 UI",
    description: "뉴스 및 미디어 사이트에 적합한 UI 템플릿.",
    price: 4000,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 8,
    name: "핀테크 대시보드 UI",
    description: "금융 서비스에 최적화된 대시보드 구성.",
    price: 6000,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 9,
    name: "의료 서비스 UI",
    description: "헬스케어 및 병원 관리용 UI 템플릿.",
    price: 5500,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 10,
    name: "교육 플랫폼 UI",
    description: "온라인 강의와 학습 관리 시스템에 적합.",
    price: 4200,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 11,
    name: "여행 예약 UI",
    description: "호텔, 항공 예약 서비스를 위한 UI 템플릿.",
    price: 4800,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 12,
    name: "음식 배달 앱 UI",
    description: "푸드 딜리버리 서비스 전용 앱 UI.",
    price: 3700,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 13,
    name: "소셜 네트워크 UI",
    description: "SNS 스타일의 인터페이스 제공.",
    price: 5200,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 14,
    name: "부동산 웹 UI",
    description: "부동산 매물 검색 및 관리에 최적화.",
    price: 4100,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 15,
    name: "헬스 피트니스 앱 UI",
    description: "운동 기록과 건강 관리 기능 포함.",
    price: 3300,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 16,
    name: "게임 포털 UI",
    description: "게임 커뮤니티 및 스토어용 UI 구성.",
    price: 5900,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 17,
    name: "채팅 메신저 UI",
    description: "실시간 메신저 서비스에 적합.",
    price: 3500,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 18,
    name: "음악 스트리밍 UI",
    description: "뮤직 플레이어 및 스트리밍 서비스 템플릿.",
    price: 4700,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 19,
    name: "영화 OTT UI",
    description: "비디오 스트리밍 플랫폼에 적합한 UI.",
    price: 5400,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 20,
    name: "크라우드 펀딩 UI",
    description: "펀딩 프로젝트 관리용 인터페이스.",
    price: 3900,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 21,
    name: "쇼핑몰 관리자 UI",
    description: "상품 및 주문 관리에 최적화된 대시보드.",
    price: 5000,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 22,
    name: "기업 홈페이지 UI",
    description: "비즈니스 웹사이트에 적합한 디자인.",
    price: 3600,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 23,
    name: "이벤트 예약 UI",
    description: "콘서트 및 행사 예약용 인터페이스.",
    price: 4500,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 24,
    name: "날씨 앱 UI",
    description: "날씨 정보 제공에 특화된 디자인.",
    price: 3100,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 25,
    name: "노트 앱 UI",
    description: "메모와 노트 관리에 적합한 UI.",
    price: 2900,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 26,
    name: "투두리스트 앱 UI",
    description: "할 일 관리에 특화된 UI 템플릿.",
    price: 2800,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 27,
    name: "캘린더 앱 UI",
    description: "일정 관리 및 캘린더 기능 제공.",
    price: 3400,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 28,
    name: "커뮤니티 포럼 UI",
    description: "Q&A 및 커뮤니티 사이트 전용 UI.",
    price: 4200,
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
  },
];

async function fakeApi(page: number, size: number) {
  await wait(300);

  const start = size * (page - 1);
  const end = size * page;

  return fakeLists.slice(start, end);
}

const SIZE = 8;

const ProductList = ({ filterOptions }: { filterOptions: FilterOptions }) => {
  const locale = useLocale();
  const [isEnd, setIsEnd] = useState(false);

  const [page, setPage] = useState(0);
  const spinnerRef = useRef<HTMLDivElement>(null);
  const [lists, setLists] = useState<ShopItem[]>([]);

  const loadingRef = useRef(false); // 옵저버 중복 실행 방지

  // filterOptions 바뀔 때 리스트 초기화
  useEffect(() => {
    setLists([]);
    setPage(0);
    setIsEnd(false);

    scrollTo(0, 0);
  }, [filterOptions]);

  // IntersectionObserver 등록
  useEffect(() => {
    if (!spinnerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loadingRef.current && !isEnd) {
          setPage((prev) => prev + 1);
        }
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(spinnerRef.current);
    return () => observer.disconnect();
  }, [isEnd]);

  // 페이지 바뀔 때 데이터 가져오기
  useEffect(() => {
    const fetchData = async () => {
      const params = new URLSearchParams();

      filterOptions.prices.forEach((priceId) =>
        params.append("prices", priceId.toString()),
      );
      filterOptions.categories.forEach((categoryId) =>
        params.append("categories", categoryId.toString()),
      );
      params.append("sort", filterOptions.sort);
      params.append("page", page.toString());
      params.append("size", SIZE.toString());
      params.append("locale", locale);

      console.log(`call ${params.toString()}`);
      loadingRef.current = true;

      const pageItems = await fakeApi(page, SIZE);

      setLists((prev) => [...prev, ...pageItems]);

      if (pageItems.length < SIZE) {
        setIsEnd(true);
      }

      loadingRef.current = false;
    };

    if (!isEnd && page !== 0) {
      fetchData();
    }
  }, [page]);

  useEffect(() => {
    if (page === 0) setLists([]);
  }, [lists.length]);

  return (
    <>
      {lists.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {lists.map((item) => (
            <AssetItem item={item} key={item.id} />
          ))}
        </div>
      )}

      {!isEnd && (
        <div
          ref={spinnerRef}
          className={`w-full animate-pulse h-[300px] bg-gray-200 rounded-xl ${lists.length !== 0 && "mt-4"}`}
        />
      )}
    </>
  );
};

export default ProductList;
