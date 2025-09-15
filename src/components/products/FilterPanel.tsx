import React, { useState } from "react";
import { FilterOptions } from "@/app/[locale]/products/page";
import { useTranslations } from "next-intl";

const categoryDatas: {
  id: number;
  name: string;
}[] = [
  {
    id: 1,
    name: "UI 키트",
  },
  {
    id: 2,
    name: "웹탬플릿",
  },
];

const priceDatas: {
  id: number;
  name: string;
}[] = [
  {
    id: 1,
    name: "2,000원 이하",
  },
  {
    id: 2,
    name: "2,000원 - 3,000원",
  },
  {
    id: 3,
    name: "3,000원 - 4,000원",
  },
  {
    id: 4,
    name: "4,000원 이상",
  },
];

const FilterPanel = ({
  setFilterOptions,
  filterOptions,
}: {
  filterOptions: FilterOptions;
  setFilterOptions: React.Dispatch<React.SetStateAction<FilterOptions>>;
}) => {
  const t = useTranslations("ProductPage");

  const [isOpen, setIsOpen] = useState(false);

  const changeCategoryOption = (id: number) => {
    const newFilterOptions: FilterOptions = {
      ...filterOptions,
      categories: filterOptions.categories?.includes(id)
        ? filterOptions.categories.filter((oldId) => oldId !== id)
        : [...(filterOptions.categories || []), id],
    };

    setFilterOptions(newFilterOptions);
  };

  const changePriceOption = (id: number) => {
    const newFilterOptions: FilterOptions = {
      ...filterOptions,
      prices: filterOptions.prices?.includes(id)
        ? filterOptions.prices.filter((oldId) => oldId !== id)
        : [...(filterOptions.prices || []), id],
    };

    setFilterOptions(newFilterOptions);
  };

  return (
    <>
      <div
        className={`z-20 fixed left-0 bottom-0 sm:sticky sm:top-8 w-full h-4/5 sm:h-auto sm:w-[250px] transition bg-white rounded-b-none sm:rounded-b-xl rounded-xl shadow-sm p-4
        ${isOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-full opacity-0 pointer-events-none"}
        sm:opacity-100 sm:translate-y-0 sm:pointer-events-auto
      `}
      >
        <h3 className="font-bold">{t("Panel.category")}</h3>
        <div className="py-4 flex flex-col gap-2">
          {categoryDatas.map((categoryData) => (
            <div key={categoryData.id}>
              <div
                className={`text-xs cursor-pointer flex items-center gap-2 transition hover:text-primary ${filterOptions.categories.includes(categoryData.id) && "text-primary"}`}
                onClick={() => changeCategoryOption(categoryData.id)}
              >
                <input
                  type="checkbox"
                  checked={filterOptions.categories.includes(categoryData.id)}
                  readOnly
                />
                {categoryData.name}
              </div>
            </div>
          ))}
        </div>
        <h3 className="font-bold">{t("Panel.price")}</h3>
        <div className="py-4 flex flex-col gap-2">
          {priceDatas.map((priceData) => (
            <div key={priceData.id}>
              <div
                className={`text-xs cursor-pointer flex items-center gap-2 transition hover:text-primary ${filterOptions.prices.includes(priceData.id) && "text-primary"}`}
                onClick={() => changePriceOption(priceData.id)}
              >
                <input
                  type="checkbox"
                  checked={filterOptions.prices.includes(priceData.id)}
                  readOnly
                />
                {priceData.name}
              </div>
            </div>
          ))}
        </div>
        <h3 className="font-bold">{t("Panel.sort")}</h3>
        <div className="flex flex-wrap gap-2 pt-4">
          {["newest", "popular", "lowPrice", "highPrice"].map((sort) => (
            <div
              key={sort}
              onClick={() => setFilterOptions({ ...filterOptions, sort })}
              className={`text-xs cursor-pointer flex items-center gap-2 hover:text-primary cursor-pointer transition ${filterOptions.sort === sort ? `font-bold text-primary` : ""}`}
            >
              {t(`Sort.${sort}`)}
            </div>
          ))}
        </div>
      </div>

      <div
        className={`sm:hidden fixed left-0 top-0 w-full h-full z-10 bg-black/50 transition  ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsOpen(false)}
      />

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`transition z-20 fixed sm:hidden bottom-4 right-4 w-12 rounded-xl border-blue-100 border-3 font-bold text-white aspect-square ${isOpen ? "bg-blue-200" : "bg-primary"}`}
      >
        O
      </button>
    </>
  );
};

export default FilterPanel;
