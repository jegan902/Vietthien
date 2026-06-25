"use client";

import React from "react";
import styles from "./titleBanner.module.css";
import { useParams } from "next/navigation";

interface TitleBannerProps {
  label: string;
  position?: string; // Giữ lại để tương thích nếu cần
  img?: string;
}

const Language: any = {
  "Tuyển dụng": { vi: "Tuyển dụng", en: "Recruitment" },
  "Liên hệ": { vi: "Liên hệ", en: "Contact" },
  "Tin tức": { vi: "Tin tức", en: "News & Events" },
  "Giới thiệu": { vi: "Giới thiệu", en: "About us" },
  "Trang chủ": { vi: "Trang chủ", en: "Home" },
  "Lĩnh vực hoạt động của Tập đoàn ZenGroup": {
    vi: "Lĩnh vực hoạt động của Tập đoàn ZenGroup",
    en: "Business",
  },
  "Lĩnh vực hoạt động": { vi: "Lĩnh vực hoạt động", en: "Business" },
};

const TitleBanner: React.FC<TitleBannerProps> = ({ label = "Banner", img }) => {
  const params = useParams();
  const locale = (params?.locale as string) || "vi";

  // Lấy nhãn theo ngôn ngữ, nếu không có thì dùng label gốc
  const translatedLabel = Language[label]?.[locale] || label;

  return (
    <div className={styles.banner} id="banners">
      {/* Aspect Ratio Container (5:1) */}
      <div className={styles.aspectRatio}>
        <img
          src={img || "/images/new_banner.jpg"}
          className={styles.image}
          alt={translatedLabel}
        />
        <div className={styles.overlay} />
      </div>

      {/* Title Box at Bottom Center */}
      <div className={styles.titleBox}>
        <h1 className={styles.titleText}>
          {translatedLabel}
        </h1>
      </div>
    </div>
  );
};

export default TitleBanner;
