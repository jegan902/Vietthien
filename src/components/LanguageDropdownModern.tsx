"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LANGUAGES = {
  vi: "Vietnamese",
  en: "English",
} as const;
type Locale = keyof typeof LANGUAGES;

// const LANGUAGE_FLAGS: Record<Locale, string> = {
//   vi: vnFlag.src,
//   en: engFlag.src,
// };

export default function LanguageDropdownModern() {
  const router = useRouter();
  const pathname = usePathname();

  const currentLocale = (pathname.split("/")[1] as Locale) || "vi";

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleSelect = (lang: Locale) => {
    if (lang === currentLocale) {
      setOpen(false);
      return;
    }

    const segments = pathname.split("/");
    segments[1] = lang;

    const nextPath = segments.join("/") || `/${lang}`;
    router.push(nextPath);
    setOpen(false);
  };

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-white/90 hover:text-white transition"
      >
        {/* <Image
          src={LANGUAGE_FLAGS[currentLocale]}
          alt={currentLocale}
          width={22}
          height={22}
          className="rounded-full"
        /> */}
        <span className="text-sm uppercase">{currentLocale}</span>
        <span className="text-xs opacity-70">▾</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-xl bg-black/70 backdrop-blur-xl shadow-xl overflow-hidden z-50">
          {(Object.keys(LANGUAGES) as Locale[]).map((lang) => (
            <button
              key={lang}
              onClick={() => handleSelect(lang)}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white/90 hover:bg-white/10 transition"
            >
              {/* <Image
                src={LANGUAGE_FLAGS[lang]}
                alt={lang}
                width={18}
                height={18}
                className="rounded-full"
              /> */}
              {LANGUAGES[lang]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
