"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

const formatter = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
});

const Page = () => {
  const t = useTranslations("PricingPage");
  const tUtils = useTranslations("Common");

  const router = useRouter();

  return (
    <div className="max-w-2xl mx-auto py-28 px-4">
      <h2 className="font-bold text-4xl text-center break-keep">
        {t("title")}
      </h2>

      <p className="text-gray-500 mt-12 text-lg text-center break-keep">
        {t("description")}
      </p>

      <div className="flex flex-col sm:flex-row mt-12 gap-8">
        <div className="transition hover:-translate-y-2 w-full sm:w-1/2 bg-white rounded-xl shadow-md p-8">
          <p className="text-2xl font-bold">{t("Plan1.title")}</p>
          <p className="my-12">
            <span className="text-4xl font-bold">
              {formatter.format(Number(t("Plan1.price")))}
            </span>
            /{tUtils("month")}
          </p>

          <ul className="flex flex-col gap-3">
            <li className="before:content-['✓'] before:text-primary flex gap-2 text-gray-500">
              {t("Plan1.ad1")}
            </li>
            <li className="before:content-['✓'] before:text-primary flex gap-2 text-gray-500">
              {t("Plan1.ad2")}
            </li>
            <li className="before:content-['✓'] before:text-primary flex gap-2 text-gray-500">
              {t("Plan1.ad3")}
            </li>
          </ul>

          <button
            onClick={() => router.push("/login")}
            className="cursor-pointer w-full py-4 mt-8 font-bold text-white flex justify-center items-center transition bg-primary hover:bg-blue-400 rounded-lg"
          >
            {t("Plan1.start")}
          </button>
        </div>

        <div className="transition hover:-translate-y-2 w-full sm:w-1/2 bg-primary text-white rounded-xl shadow-md p-8">
          <p className="text-2xl font-bold">{t("Plan2.title")}</p>
          <p className="my-12">
            <span className="text-4xl font-bold">
              {formatter.format(Number(t("Plan2.price")))}
            </span>
            /{tUtils("month")}
          </p>

          <ul className="flex flex-col gap-3">
            <li className="before:content-['✓'] flex gap-2">
              {t("Plan2.ad1")}
            </li>
            <li className="before:content-['✓'] flex gap-2 ">
              {t("Plan2.ad2")}
            </li>
            <li className="before:content-['✓'] flex gap-2 ">
              {t("Plan2.ad3")}
            </li>
          </ul>

          <button
            onClick={() => router.push("/login")}
            className="cursor-pointer w-full py-4 mt-8 font-bold text-primary flex justify-center items-center bg-white transition hover:bg-blue-100 rounded-lg"
          >
            {t("Plan2.start")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;
