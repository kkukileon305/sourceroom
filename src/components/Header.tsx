import { useTranslations } from "next-intl";
import Link from "next/link";

const gnbs = ["products", "pricing", "login", "become-seller"];

const Header = () => {
  const t = useTranslations("Header");
  return (
    <header className="shadow-md bg-white">
      <div className="flex justify-between items-center max-w-5xl mx-auto p-4">
        <Link href="/" className="font-bold text-2xl text-primary">
          {t("title")}
        </Link>

        <div className="gap-8 hidden sm:flex">
          {gnbs.map((gnb) => (
            <div key={gnb}>
              <Link
                href={`/${gnb}`}
                className="font-medium text-sm hover:bg-gray-100 hover:text-primary px-2 py-1 transition rounded-lg"
              >
                {t(`gnbs.${gnb}`)}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
