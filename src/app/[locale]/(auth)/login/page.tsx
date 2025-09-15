import React from "react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

const Page = async () => {
  const t = await getTranslations("Login");

  return (
    <div className="min-h-[calc(100vh-64px)] flex justify-center items-center">
      <div className="w-full max-w-[400px] bg-white p-12 rounded-2xl shadow-lg">
        <h2 className="text-center text-3xl font-bold">{t("title")}</h2>

        <p className="text-center my-8 text-gray-600 break-keep">
          {t("description")}
        </p>

        <div className="flex flex-col w-full gap-4">
          <Link
            href={"/register"}
            className="flex justify-center items-center gap-4 py-4 transition hover:-translate-y-1 border border-gray-300 rounded-lg"
          >
            <img
              src="https://www.google.com/favicon.ico"
              className="w-5 h-5"
              alt="Google"
            />
            {t("startWithGoogle")}
          </Link>
          <Link
            href={"/register"}
            className="flex justify-center items-center bg-primary text-white gap-4 py-4 transition hover:-translate-y-1 border border-transparent rounded-lg"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"
                fill="currentColor"
              ></path>
            </svg>
            {t("startWithEmail")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Page;
