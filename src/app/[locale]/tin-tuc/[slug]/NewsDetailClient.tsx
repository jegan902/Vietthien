"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useFetchNewsArticle, useFetchNewsArticles } from "@/apis/queryFunctions/news";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import sanitizeDOMData from "@/utils/sanitizeDOMData";
import useWindowSize from "@/hooks/useWindowSize";
import styles from "./newsDetail.module.css";
import AppBreadcrumbs from "@/components/Common/AppBreadcrumbs";
import Footer from "@/components/Layouts/Footer/index";

function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

export default function NewsDetailClient({
  slug,
  locale
}: {
  slug: string;
  locale: string;
}) {
  const { isMobile, isTablet } = useWindowSize();
  const [notFound, setNotFound] = useState(false);
  const { data: detail, isFetched } = useFetchNewsArticle(slug) as any;

  const { data: news } = useFetchNewsArticles({
    limit: 6,
    page: 1,
    condition: {
      ngon_ngu: locale,
      loai_tin_tuc: ["Tin tức", "Tin tức Việt Thiên", "Tin tức cà phê"],
    },
  });

  useEffect(() => {
    if (isFetched && (!detail || Object.keys(detail).length === 0)) {
      setNotFound(true);
    }
    if (isFetched && detail?.title) {
      setNotFound(false); // Reset if found later
      // Logic for IDs (TOC)
      const elms = document.querySelectorAll(".post-content h1, .post-content h2, .post-content h3");
      elms.forEach((elm) => {
        if (elm.textContent) {
          elm.setAttribute("id", slugify(elm.textContent));
        }
      });
    }
  }, [isFetched, detail]);

  if (notFound) {
    return (
      <div className={styles.notFoundContainer}>
        <h2 className={styles.notFoundTitle}>
          {locale === "vi" ? "Tin tức không tồn tại" : "News does not exist"}
        </h2>
      </div>
    );
  }

  const breadcrumbs = [
    { title: locale === "vi" ? "Trang chủ" : "Home", href: "/" },
    { title: locale === "vi" ? "Tin tức" : "News", href: `/${locale}/tin-tuc` },
    { title: detail?.title || "...", href: "#" }
  ];

  const sameNews = news ? news.filter((n: any) => n.slug !== slug).slice(0, 5) : [];

  return (
    <div className={styles.newsWrapper} style={{ paddingTop: "0px" }}>
      {/* Title Banner - Design Match */}
      <div style={{
        height: "300px",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        marginBottom: "20px",
        position: "relative",
        overflow: "hidden"
      }}>
        <Image
          src="/images/new_banner.jpg"
          alt="Banner"
          fill
          style={{ objectFit: "cover" }}
        />
        <div style={{
          backgroundColor: "rgba(46, 92, 66, 0.9)",
          padding: "15px 80px",
          color: "#fff",
          zIndex: 1,
          borderRadius: "4px 4px 0 0",
          marginBottom: "0px"
        }}>
          <h1 style={{
            fontSize: "32px",
            margin: 0,
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700
          }}>
            {locale === "vi" ? "Tin tức" : "News"}
          </h1>
        </div>
      </div>

      <div className={styles.container}>
        {/* Breadcrumbs */}
        <div style={{ marginTop: "65px", marginBottom: "10px" }}>
          <AppBreadcrumbs items={breadcrumbs} isLoading={!detail && !isFetched} />
        </div>

        <div className={styles.grid}>
          {/* Main Article */}
          <article className={styles.mainCol}>
            <div className={styles.titleWrapper}>
              {!detail ? (
                <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
              ) : (
                <h1 className={styles.title} style={{ textTransform: "uppercase" }}>{detail.title}</h1>
              )}
            </div>

            <div className={styles.meta}>
              {!detail ? (
                <div className={`${styles.skeleton} ${styles.skeletonMeta}`} />
              ) : (
                <>
                  <span className={styles.metaAuthor} style={{ textTransform: "uppercase" }}>
                    {detail.tac_gia || (locale === "vi" ? "VIỆT THIÊN" : "VIET THIEN")}
                  </span>
                  <span className={styles.metaDivider}>|</span>
                  <span>
                    {new Date(detail.date_updated || detail.date_created || Date.now()).toLocaleDateString(locale, {
                      year: "numeric",
                      month: "2-digit",
                      day: "2-digit",
                    })}
                  </span>
                </>
              )}
            </div>

            <div className={`${styles.content} post-content`}>
              {detail?.content || detail?.noi_dung ? (
                sanitizeDOMData(detail.content || detail.noi_dung, {})
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div className={`${styles.skeleton} ${styles.skeletonText}`} />
                  <div className={`${styles.skeleton} ${styles.skeletonText}`} />
                  <div className={`${styles.skeleton} ${styles.skeletonText}`} style={{ width: "70%" }} />
                  <div className={`${styles.skeleton} ${styles.skeletonText}`} style={{ width: "90%" }} />
                </div>
              )}
            </div>
          </article>

          {/* Sidebar */}
          <aside className={styles.sideCol}>
            <h3 style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "18px",
              marginBottom: "20px",
              color: "#fff",
              backgroundColor: "#2e5c42",
              padding: "12px 16px",
              width: "100%",
              fontWeight: 600
            }}>
              {locale === "vi" ? "Có thể bạn quan tâm" : "You may be interested"}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
              {sameNews.map((item: any) => (
                <a
                  key={item._id}
                  href={`/${locale}/tin-tuc/${item.slug}`}
                  style={{ display: "flex", flexDirection: "column", gap: "12px", textDecoration: "none", color: "inherit" }}
                >
                  <div style={{ width: "100%", height: "200px", position: "relative", borderRadius: "4px", overflow: "hidden" }}>
                    <Image
                      src={appendImageUrlFromAPI({ src: item.picture, size: "m" })}
                      alt={item.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      margin: 0,
                      lineHeight: 1.4,
                      textTransform: "uppercase",
                      color: "#333"
                    }}>
                      {item.title}
                    </h4>
                  </div>
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
