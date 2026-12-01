import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { LanguageButton } from "./LanguageButton";

export default async function Navbar({
  variant,
}: {
  variant?: "m0" | "default";
}) {
  const t = await getTranslations();
  const locale = await getLocale();
  const payload = await getPayload({ config: configPromise });
  const links = await payload.find({
    collection: "links",
    locale,
  });
  return (
    <nav
      className={`${variant === "m0" ? "bg-concrete" : "border-b-2 border-accent-dark bg-accent-light"} z-10 flex w-full flex-wrap items-center justify-between font-mono`}
    >
      <Link
        href="/"
        className={`${variant === "m0" ? "text-xl md:pl-8" : "bg-accent-dark text-lg"} min-w-[300px] flex-1 p-4 text-center font-bold text-cream sm:text-left`}
      >
        {t("navbar-title")}
      </Link>
      <ul
        className={`${variant === "m0" ? "text-cream" : "text-header"} flex flex-1 content-between space-x-4 p-4`}
      >
        {links.docs.map((link) => (
          <Link
            href={`/${link.page}`}
            key={link.id}
            className="flex-1 text-center font-bold hover:underline"
          >
            {link.name}
          </Link>
        ))}
        <LanguageButton />
      </ul>
    </nav>
  );
}
