"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useFetchNewsArticles } from "@/apis/queryFunctions/news";
import useWindowSize from "@/hooks/useWindowSize";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import ActionButton from "@/components/Common/ActionButton";
import styles from "./newsSection.module.css";

import { dictionaries, Locale } from "@/utils/i18n";

export default function NewsSection({ isActive, locale }: { isActive?: boolean; locale: string }) {
  const dict = dictionaries[locale as Locale] || dictionaries.vi;
  
  const { data: news } = useFetchNewsArticles({
    condition: {
      ngon_ngu: locale,
      loai_tin_tuc: { $in: ["Tin tức", "Tin tức Việt Thiên", "Tin tức cà phê"] },
    },
  });

  const { isMobile, isTablet, isDesktop } = useWindowSize();
  const latest = news?.[0];
  const rightList = news ? news.slice(1, 4) : [];

  const sizePack = isMobile
    ? {
        bigTitle: "18px",
        bigImgHeight: 400,
        sectionPadding: "40px 0",
      }
    : isTablet
    ? {
        bigTitle: "22px",
        bigImgHeight: 500,
        sectionPadding: "60px 0",
      }
    : {
        bigTitle: "20px",
        bigImgHeight: 320,
        sectionPadding: "30px 0",
      };

  return (
    <section 
      className={styles.section}
      style={{ padding: sizePack.sectionPadding }}
    >
      <div className={`${styles.inner} ${isActive ? styles.inView : ""}`}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* LEFT COLUMN: BIG NEWS */}
            <div className={styles.leftCol}>
              <div className={styles.header}>
                <h2 className={styles.title} style={{ fontSize: isMobile ? "22px" : "26px" }}>
                  {dict.homeNews?.latestNews || "TIN TỨC MỚI NHẤT"}
                </h2>
                <p className={styles.subtitle}>
                  {dict.homeNews?.subtitle || "Cập nhật thông tin nổi bật mới nhất"}
                </p>
              </div>

              {latest ? (
                <a href={`/${locale}/tin-tuc/${latest.slug}`} className={styles.bigCard}>
                  <div style={{ height: sizePack.bigImgHeight, position: "relative" }}>
                    <Image
                      src={appendImageUrlFromAPI({ src: latest.picture, size: "l" })}
                      alt={latest.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                    <div className={styles.bigOverlay} />
                    <div className={styles.bigInfo}>
                      <h3 className={styles.bigNewsTitle} style={{ fontSize: sizePack.bigTitle }}>
                        {latest.title}
                      </h3>
                      <p className={styles.date}>
                        {new Date(latest.date_updated).toLocaleDateString(locale)}
                      </p>
                    </div>
                  </div>
                </a>
              ) : (
                <div style={{ height: sizePack.bigImgHeight, backgroundColor: "#f2f2f2", borderRadius: 16 }} />
              )}
            </div>

            {/* RIGHT COLUMN: SMALL LIST */}
            <div className={styles.rightCol}>
              <div className={styles.smallList}>
                {!isMobile && (
                  <img
                    className={styles.decoImg}
                    src="/images/Layer_1.png"
                    alt="deco"
                  />
                )}

                {rightList.map((item) => (
                  <a key={item._id} href={`/${locale}/tin-tuc/${item.slug}`} className={styles.smallCard}>
                    <div className={styles.smallImgWrapper}>
                      <Image
                        src={appendImageUrlFromAPI({ src: item.picture, size: "s" })}
                        alt={item.title}
                        width={400}
                        height={300}
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div className={styles.smallContent}>
                      <h4 className={styles.smallNewsTitle} style={{ fontSize: "14px" }}>
                        {item.title}
                      </h4>
                      <p className={styles.smallDate}>
                        {new Date(item.date_updated).toLocaleDateString(locale)}
                      </p>
                    </div>
                  </a>
                ))}

                <div className={styles.btnWrapper}>
                  <ActionButton label={dict.homeNews?.viewAll || "Xem tất cả tin tức"} link={`/${locale}/tin-tuc`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
