"use client";

import React, { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useFetchNewsArticles, useFetchNewsArticlesCount } from "@/apis/queryFunctions/news";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import AppBreadcrumbs from "@/components/Common/AppBreadcrumbs";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useHeader } from "@/context/HeaderLayoutContext";
import styles from "./categoryNews.module.css";

const LIMIT = 12;

export default function CoffeeNewsPage() {
  const params = useParams();
  const locale = (params?.locale as string) || "vi";
  const [page, setPage] = useState(1);

  const breadcrumbs = [
    { title: locale === "vi" ? "Trang chủ" : "Home", href: `/${locale}` },
    { title: locale === "vi" ? "Tin tức Việt Thiên" : "Viet Thien News", href: `/${locale}/tin-tuc` },
    { title: locale === "vi" ? "Tin tức cà phê" : "Coffee News", href: "#" },
  ];

  const { setHeaderStyle } = useHeader();

  React.useEffect(() => {
    setHeaderStyle({ transparent: false });
  }, [setHeaderStyle]);

  const options = useMemo(() => ({
    page,
    limit: LIMIT,
    condition: {
      ngon_ngu: locale,
      loai_tin_tuc: { $in: ["Tin tức cà phê", "Tin tức coffee", "Cà phê"] }
    },
  }), [page, locale]);

  const { data: news, isLoading } = useFetchNewsArticles(options);
  const { data: newsCount } = useFetchNewsArticlesCount(options);

  const totalPages = Math.ceil((newsCount || 0) / LIMIT);
  const [jumpPage, setJumpPage] = useState("");

  const handleJump = () => {
    const pageNum = parseInt(jumpPage);
    if (pageNum >= 1 && pageNum <= totalPages) {
      setPage(pageNum);
      setJumpPage("");
    }
  };

  const getPageRange = () => {
    const range = [];
    const delta = 2; // Number of pages to show around current page

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 || 
        i === totalPages || 
        (i >= page - delta && i <= page + delta)
      ) {
        range.push(i);
      } else if (range[range.length - 1] !== "...") {
        range.push("...");
      }
    }
    return range;
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    return (
      <div className={styles.pagination}>
        <button 
          className={styles.pageBtn} 
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          <ChevronLeft size={18} />
        </button>

        {getPageRange().map((p, i) => (
          p === "..." ? (
            <span key={`dots-${i}`} className={styles.ellipsis}>...</span>
          ) : (
            <button
              key={`page-${p}`}
              className={`${styles.pageBtn} ${page === p ? styles.activePage : ""}`}
              onClick={() => setPage(Number(p))}
            >
              {p}
            </button>
          )
        ))}

        <button 
          className={styles.pageBtn} 
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          <ChevronRight size={18} />
        </button>

        <div className={styles.jumpWrapper}>
          <input 
            type="number" 
            className={styles.jumpInput} 
            placeholder={locale === "vi" ? "Trang..." : "Page..."}
            value={jumpPage}
            onChange={(e) => setJumpPage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleJump()}
          />
          <button className={styles.jumpBtn} onClick={handleJump}>
            <ChevronRight size={18} />
          </button>
        </div>

        <div className={styles.pageInfo}>
          {page} / {totalPages}
        </div>
      </div>
    );
  };

  return (
    <div className={styles.wrapper}>
      {/* Banner */}
      <div className={styles.banner}>
        <Image 
          src="/images/cafe_banner.jpg" 
          alt="Coffee News" 
          fill 
          style={{ objectFit: "cover" }} 
          priority 
        />
        <h1 className={styles.bannerTitle}>
          {locale === "vi" ? "Tin tức coffee" : "Coffee News"}
        </h1>
      </div>

      <div className={styles.container}>
        <div className={styles.breadcrumbsWrapper}>
          <AppBreadcrumbs items={breadcrumbs} isLoading={false} />
        </div>

        <div className={styles.grid}>
          {isLoading ? (
            [...Array(LIMIT)].map((_, i) => (
              <div key={i} className={`${styles.card} ${styles.skeleton}`} style={{ height: "300px" }} />
            ))
          ) : news && news.length > 0 ? (
            news.map((item: any) => (
              <Link key={item._id} href={`/${locale}/tin-tuc/${item.slug}`} className={styles.card}>
                <div className={styles.imgWrapper}>
                  <Image 
                    src={appendImageUrlFromAPI({ src: item.picture, size: "m" })} 
                    alt={item.title} 
                    fill 
                    style={{ objectFit: "cover" }} 
                  />
                </div>
                <div className={styles.content}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <div className={styles.date}>
                    {new Date(item.date_updated).toLocaleDateString(locale)}
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "100px 0" }}>
              {locale === "vi" ? "Không có tin tức nào." : "No news articles found."}
            </div>
          )}
        </div>

        {renderPagination()}
      </div>

    </div>
  );
}
