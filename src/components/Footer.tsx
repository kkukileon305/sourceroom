"use client";

import React from "react";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();

  if (pathname.includes("/products")) {
    return null;
  }

  return (
    <footer className="h-[800px] bg-gray-200 flex justify-center items-center">
      This is Footer {pathname}
    </footer>
  );
};

export default Footer;
