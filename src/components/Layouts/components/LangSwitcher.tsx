"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const segments = pathname.split("/");
  const currentLocale = segments[1];

  const switchLang = (locale: string) => {
    segments[1] = locale;
    router.push(segments.join("/"));
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => switchLang("vi")}
        className={currentLocale !== "vi" ? "grayscale" : ""}
      >
        <Image src="icon_VnFlag.svg" width={26} height={18} alt="vi" />
      </button>

      <button
        onClick={() => switchLang("en")}
        className={currentLocale !== "en" ? "grayscale" : ""}
      >
        <Image src="icon_EnFlag.svg" width={26} height={18} alt="en" />
      </button>
    </div>
  );
}
