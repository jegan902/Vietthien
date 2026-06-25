"use client";

import React, { useState, useEffect, KeyboardEvent, MouseEvent } from "react";
import ReactDOM from "react-dom";
import Image from "next/image";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import styles from "./SearchOverlay.module.css";
import { dictionaries } from "@/utils/i18n";

export default function SearchOverlay(): JSX.Element {
  const [open, setOpen] = useState<boolean>(false);
  const [searchTerms, setSearchTerms] = useState<string>("");
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "vi";
  const dictionary = dictionaries[locale as "vi" | "en"] || dictionaries.vi;

  const router = useRouter();

  const handleSearch = (): void => {
    if (!searchTerms.trim()) return;

    router.push(
      `/mua-hang/tim-kiem?keyword=${encodeURIComponent(searchTerms)}`
    );
    setOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") handleSearch();
  };

  const overlayContent = (
    <div className={styles.overlay} onClick={() => setOpen(false)}>
      <button className={styles.closeBtn} onClick={() => setOpen(false)}>
        <span style={{ color: "white", fontSize: 22 }}>✕</span>
      </button>

      <div
        className={styles.contentWrapper}
        onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
      >
        <p className={styles.titleText}>Chúng tôi có thể giúp bạn tìm kiếm?</p>

        <div className={styles.searchBox}>
          <input
            type="text"
            className={styles.input}
            value={searchTerms}
            onChange={(e) => setSearchTerms(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              dictionary?.menu?.search?.title || "Tìm kiếm sản phẩm..."
            }
            autoFocus
          />

          <button className={styles.iconBtn} onClick={handleSearch}>
            <Image src={`/icons/icon_search.svg`} alt="search" width={22} height={22} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Nút mở search */}
      <button className={styles.searchBtn} onClick={() => setOpen(true)}>
        <div className={styles.searchIconWrapper}>
          <Image
            src={`/icons/icon_search.svg`}
            alt="search"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
      </button>

      {/* Render overlay qua Portal */}
      {open &&
        typeof window !== "undefined" &&
        ReactDOM.createPortal(overlayContent, document.body)}
    </>
  );
}
