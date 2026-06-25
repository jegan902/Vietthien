"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./about.module.css";
import { useFetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import { sanitizeHTMLKeepStyleWithFont, stripHTML } from "@/utils/stripHTML";
import sanitizeDOMData from "@/utils/sanitizeDOMData";
import { useResponsive } from "@/hooks/useResponsive";
import ActionButton from "@/components/Common/ActionButton";
import PartnerNPaper from "@/components/Homepage/PartnerSection/PartnerSection"; // Assuming this is the existing one

// Sub-components will be defined here or imported
import InfoSection from "./components/InfoSection";
import TimelineSection from "./components/TimelineSection";
import WhyChooseSection from "./components/WhyChooseSection";

interface GioiThieuClientProps {
  initialData: any;
  commonData: any;
  locale: string;
}
import { useHeader } from "@/context/HeaderLayoutContext";

export default function GioiThieuClient({ initialData, commonData, locale }: GioiThieuClientProps) {
  const { data: fetchResult } = useFetchEcompage("trang-gioi-thieu-viet-thien", locale);
  const data = fetchResult || initialData;
  const { isDesktop, isTablet, isMobile } = useResponsive();
  const { setHeaderStyle } = useHeader();

  useEffect(() => {
    setHeaderStyle({ transparent: false });
  }, [setHeaderStyle]);

  const listInfo = data?.add_on_data || [];
  const chonVietThien = (data?.add_on_data_2 || []).slice(0, 5);
  const timeline = data?.add_on_data_3 || [];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = listInfo?.[activeIndex];
  const banner = activeItem?.picture || listInfo?.[0]?.picture;

  if (!data) return null;

  return (
    <div className={styles.section}>
      {/* ===== BANNER SECTION ===== */}
      <section className={styles.bannerSection}>
        {banner && (
          <Image
            src={appendImageUrlFromAPI({ src: banner })}
            alt="Banner Giới thiệu"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
            className={styles.bannerBgImage}
          />
        )}
        <div className={styles.bannerOverlay} />

        <div className={styles.bannerContent}>
          {/* Nav Buttons */}
          <div className={styles.navSticky}>
            {listInfo.map((item: any, index: number) => (
              <button
                key={index}
                className={`${styles.navBtn} ${activeIndex === index ? styles.navBtnActive : ""}`}
                onClick={() => setActiveIndex(index)}
              >
                {item?.summary}
              </button>
            ))}
          </div>

          {/* Active Content */}
          <div className="relative z-10 text-white max-w-4xl mx-auto">
            {activeItem?.title && (
              <motion.div
                key={`title-${activeIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={styles.bannerTitle}
              >
                {activeItem.title}
              </motion.div>
            )}

            {activeItem?.content && (
              <motion.div
                key={`content-${activeIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={styles.bannerDesc}
                dangerouslySetInnerHTML={{
                  __html: activeItem.content,
                }}
              />
            )}
          </div>
        </div>
      </section>

      {/* ===== PARTNER & CERTIFICATES ===== */}
      <div className="pt-40 pb-32 bg-white">
        <PartnerNPaper isActive={true} data={commonData} locale={locale} />
      </div>

      {/* ===== TIMELINE SECTION ===== */}
      <TimelineSection
        apiData={timeline}
        title={chonVietThien[0]?.title}
        subtitle={chonVietThien[0]?.summary}
      />

      {/* ===== WHY CHOOSE SECTION ===== */}
      <WhyChooseSection chonVietThien={chonVietThien} />
    </div>
  );
}
