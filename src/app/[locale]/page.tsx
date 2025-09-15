import Link from "next/link";
import { useTranslations } from "next-intl";
import NewListWithSuspense from "@/components/NewList";

export default function HomePage() {
  const t = useTranslations("MainPage");
  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <div className="bg-gradient-to-r from-[#007AFF] to-[#5856D6] rounded-xl flex flex-col gap-6 justify-center items-center p-8">
        <h1 className="text-4xl font-bold text-white text-center break-keep">
          {t("title")}
        </h1>
        <p className="text-white">{t("description")}</p>

        <Link
          href="/products"
          className="text-white px-4 py-2 border-white border-2 rounded-xl"
        >
          {t("products")}
        </Link>
      </div>
      <p className="py-8 text-2xl font-bold">{t("updateList")}</p>

      <NewListWithSuspense />
    </div>
  );
}
