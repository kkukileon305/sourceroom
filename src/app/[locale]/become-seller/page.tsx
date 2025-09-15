import React from "react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

const Page = async () => {
  const t = await getTranslations("BecomeSeller");
  return (
    <div className="max-w-5xl px-4 py-32 mx-auto">
      <h2 className="font-bold text-5xl leading-18 text-center break-keep">
        {t.rich("title", {
          br: () => <br />,
        })}
      </h2>

      <p className="text-gray-400 text-center my-24 leading-6 break-keep">
        {t.rich("description", {
          br: () => <br />,
        })}
      </p>

      <div className="flex justify-center">
        <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-black" />
      </div>

      <div className="flex justify-between gap-8 flex-col lg:flex-row my-24">
        <div className="flex-1 lg:flex-1/3 bg-white shadow-md rounded-xl p-8 transition hover:-translate-y-1">
          <p className="font-bold text-2xl">{t("Ad1.title")}</p>
          <p className="text-gray-500 mt-6">{t("Ad1.description")}</p>
        </div>
        <div className="flex-1 lg:flex-1/3 bg-white shadow-md rounded-xl p-8 transition hover:-translate-y-1">
          <p className="font-bold text-2xl">{t("Ad2.title")}</p>
          <p className="text-gray-500 mt-6">{t("Ad2.description")}</p>
        </div>
        <div className="flex-1 lg:flex-1/3 bg-white shadow-md rounded-xl p-8 transition hover:-translate-y-1">
          <p className="font-bold text-2xl">{t("Ad3.title")}</p>
          <p className="text-gray-500 mt-6">{t("Ad3.description")}</p>
        </div>
      </div>

      <div className="flex justify-center">
        <Link
          href="/become-seller/apply"
          className="py-4 px-8 bg-primary rounded-xl font-bold text-2xl text-white hover:bg-primary-purple transition"
        >
          {t("button")}
        </Link>
      </div>
    </div>
  );
};

export default Page;
