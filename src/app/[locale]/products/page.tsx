"use client";

import React, { useState } from "react";
import FilterPanel from "@/components/products/FilterPanel";
import { useTranslations } from "next-intl";
import ProductList from "@/components/products/ProductList";

export type FilterOptions = {
  categories: number[]; // 이넘? 여러개 가능
  prices: number[]; // 단계? 여러개 가능
  sort: string; // 이넘?
};

const Page = () => {
  const t = useTranslations("ProductPage");

  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    categories: [],
    prices: [],
    sort: "newest",
  });

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 flex flex-col items-start sm:flex-row gap-8">
      <FilterPanel
        filterOptions={filterOptions}
        setFilterOptions={setFilterOptions}
      />
      <div className="relative w-full sm:w-[calc(100%-282px)]">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">{t("title")}</h2>
          <div className="hidden text-sm gap-8 md:flex">
            {["newest", "popular", "lowPrice", "highPrice"].map((sort) => (
              <div
                key={sort}
                onClick={() => setFilterOptions({ ...filterOptions, sort })}
                className={`hover:text-primary cursor-pointer transition ${filterOptions.sort === sort ? `font-bold text-primary` : ""}`}
              >
                {t(`Sort.${sort}`)}
              </div>
            ))}
          </div>
        </div>
        <ProductList filterOptions={filterOptions} />
      </div>
    </div>
  );
};

export default Page;
