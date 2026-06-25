"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import styles from "../about.module.css";
import YearBg from "./YearBg";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import { useResponsive } from "@/hooks/useResponsive";

function getProxiedImageUrl(url: string, width: number = 640) {
  if (!url) return "";
  if (url.startsWith("http") && url.includes("api.flexzen.app")) {
    return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`;
  }
  return url;
}

export default function TimelineSection({ apiData, title, subtitle }: { apiData: any; title: string; subtitle: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const [showNav, setShowNav] = useState(false);
  const { isMobile, isTablet } = useResponsive();

  const timelineData = useMemo(() => {
    return parseTimelineData(apiData);
  }, [apiData]);

  const sortedData = useMemo(() => {
    return [...timelineData].reverse().map((item, index, arr) => ({
      ...item,
      isLast: index === arr.length - 1,
    }));
  }, [timelineData]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const isInView = rect.top < window.innerHeight * 0.4 && rect.bottom > window.innerHeight * 0.4;
      setShowNav(isInView);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const index = Number(e.target.getAttribute("data-index"));
          if (e.isIntersecting) {
            setActive(index);
            setVisibleItems((prev) => (prev.includes(index) ? prev : [...prev, index]));
          }
        });
      },
      { threshold: 0.4 }
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [sortedData]);

  const scrollTo = (i: number) => {
    itemRefs.current[i]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section className={styles.timelineWrap} ref={sectionRef}>
      {/* NAV */}
      <div className={`${styles.timelineNav} ${showNav ? styles.navShow : ""}`}>
        {sortedData.map((item, i) => (
          <button
            key={item.id}
            onClick={() => scrollTo(i)}
            className={`${styles.navBtnTimeline} ${i === active ? styles.navBtnTimelineActive : ""}`}
          >
            {item.year}
          </button>
        ))}
      </div>

      {/* Header */}
      <div className={styles.timelineHeader}>
        <div className={styles.titleLine}></div>
        <div className="text-center px-8">
          <h2 className={styles.timelineTitleMain}>{title}</h2>
          <p className={styles.timelineSubtitle}>{subtitle}</p>
        </div>
        <div className={styles.titleLine}></div>
      </div>

      {/* ITEMS */}
      <div className={styles.timelineList}>
        {sortedData.map((item, i) => {
          const isReverse = i % 2 === 0 && !item.isLast;

          return (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              data-index={i}
              className={`${styles.timelineItem} ${styles[`item_${i}`]} ${i % 2 === 0 ? styles.reverse : ""} ${visibleItems.includes(i) ? styles.visible : ""
                }`}
            >
              {/* TEXT */}
              <div className={`${styles.timelineText} ${styles[`timelineText_${i}`]}`}>
                <div className={styles.yearWrap}>
                  <YearBg />
                  <span>{item.year}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.content}</p>
              </div>

              {/* IMAGE & DECO */}
              {!item.isLast && (
                <div className={styles.imageContainer}>
                  <img
                    className={`${styles.timelineImage} ${styles[`timelineImage_${i}`]}`}
                    src={getProxiedImageUrl(item.image, 640)}
                    alt={item.title}
                    loading="lazy"
                  />
                  <img
                    className={`${styles.decoDashed} ${styles[`decoDashed_${i}`]}`}
                    src={getProxiedImageUrl(item.decoCenter, 384)}
                    alt=""
                    loading="lazy"
                  />
                </div>
              )}

              {/* SIDE DECO */}
              {!item.isLast && (
                <div className={styles.sideDecoWrap}>
                  <img
                    className={`${styles.decoLeft} ${styles[`decoLeft_${i}`]}`}
                    src={getProxiedImageUrl(item.decoSide, 384)}
                    alt=""
                    loading="lazy"
                  />
                  <img
                    className={`${styles.decoRight} ${styles[`decoRight_${i}`]}`}
                    src={getProxiedImageUrl(item.decoOpSide, 384)}
                    alt=""
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function parseTimelineData(apiData: any[]) {
  if (!Array.isArray(apiData)) return [];

  return apiData
    .sort((a, b) => a.stt - b.stt)
    .map((item) => {
      const cleanContent =
        item?.content
          ?.replace(/<\/?p>/g, "")
          ?.replace(/<br\s*\/?>/g, "\n")
          ?.trim() || "";

      return {
        id: item.summary || item.__id_tmp__,
        year: item.summary || "",
        title: item.title || "",
        content: cleanContent,
        image: appendImageUrlFromAPI({ src: item.picture }),
        decoCenter: appendImageUrlFromAPI({ src: item.picture_2 }),
        decoSide: appendImageUrlFromAPI({ src: item.picture_3 }),
        decoOpSide: appendImageUrlFromAPI({ src: item.picture_4 }),
      };
    });
}
