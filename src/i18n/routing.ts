import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["ko-KR"],

  // Used when no locale matches
  defaultLocale: "ko-KR",
});
