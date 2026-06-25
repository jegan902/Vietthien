"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import {
  useFetchProductCollection,
  useFetchProductCount,
} from "@/apis/queryFunctions/productFunctions";
import { useFetchDmnvts } from "@/apis/queryFunctions/categoryFunctions";
import Container from "@/components/Layouts/Container/Container";
import ProductCard from "@/components/Product/ProductCard";
import FilterBar from "@/components/Product/FilterBar";
import SortSelect from "@/components/Product/SortSelect";
import Pagination from "@/components/Product/Pagination";
import styles from "./sanpham.module.css";

import { dictionaries, Locale } from "@/utils/i18n";

const PAGE_SIZE = Number(process.env.COLLECTION_LOADING_NUMBER || 16);

function getSortObj(sortKey: string) {
  switch (sortKey) {
    case "price-asc":
      return { gia_ban_le: 1 };
    case "price-desc":
      return { gia_ban_le: -1 };
    case "name-asc":
      return { ten_vt: 1 };
    default:
      return { date_updated: -1 };
  }
}

interface ProductsClientProps {
  seo?: any;
  locale?: string;
}

export default function ProductsClient({ seo, locale = "vi" }: ProductsClientProps) {
  const dict = dictionaries[locale as Locale] || dictionaries.vi;
  const [page, setPage] = useState(1);
  const [sortQuery, setSortQuery] = useState("newest");
  const [selectedDmnvts, setSelectedDmnvts] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{
    min?: number;
    max?: number;
  }>({});

  // Fetch all product groups (dmnvt) for filter + default fetch
  const { data: allDmnvts } = useFetchDmnvts({
    condition: { shared: true, status: true },
  });

  // All available category IDs for fetching
  const allDmnvtIds = useMemo(() => {
    return (allDmnvts || [])
      .filter((item: any) => item?.ma_nganh_hang)
      .map((item: any) => item._id);
  }, [allDmnvts]);

  // Which IDs to actually use for fetching
  const activeDmnvtIds =
    selectedDmnvts.length > 0 ? selectedDmnvts : allDmnvtIds;

  // Build condition with price range
  const fetchCondition = useMemo(() => {
    const cond: any = {};
    if (priceRange.min !== undefined || priceRange.max !== undefined) {
      cond.gia_ban_le = {};
      if (priceRange.min !== undefined) cond.gia_ban_le.$gte = priceRange.min;
      if (priceRange.max !== undefined) cond.gia_ban_le.$lte = priceRange.max;
    }
    return cond;
  }, [priceRange]);

  // Options for fetching
  const fetchOptions = useMemo(
    () => ({
      page,
      sort: getSortObj(sortQuery),
      condition: fetchCondition,
    }),
    [page, sortQuery, fetchCondition],
  );

  const {
    data: products,
    isLoading,
    isFetched,
  } = useFetchProductCollection(fetchOptions, activeDmnvtIds);

  const { data: productCount } = useFetchProductCount({
    options: { condition: { ma_nvt: activeDmnvtIds, ...fetchCondition } },
  });

  const totalPages = Math.max(1, Math.ceil((productCount || 0) / PAGE_SIZE));

  // Reset to page 1 on filter/sort change
  useEffect(() => {
    setPage(1);
  }, [selectedDmnvts, sortQuery, priceRange]);

  const skeletons = useMemo(() => new Array(PAGE_SIZE).fill(null), []);

  const handleReset = () => {
    setSelectedDmnvts([]);
    setPriceRange({});
    setSortQuery("newest");
    setPage(1);
  };

  return (
    <div className={styles.wrapper}>
      {/* ═══ HERO BANNER ═══ */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          {/* Side Decorations */}
          {seo?.picture_2 && (
            <div className={styles.sideDecoLeft}>
              <Image 
                src={appendImageUrlFromAPI({ src: seo.picture_2, size: "l" })} 
                alt="Deco" 
                width={200} 
                height={200} 
                className={styles.decoImg} 
              />
            </div>
          )}
          {seo?.picture_3 && (
            <div className={styles.sideDecoRight}>
              <Image 
                src={appendImageUrlFromAPI({ src: seo.picture_3, size: "l" })} 
                alt="Deco" 
                width={200} 
                height={200} 
                className={styles.decoImg} 
              />
            </div>
          )}

          <div className={styles.heroMainContent}>
            <h1 className={styles.heroTitle}>
              {locale === "en" && seo?.title === "Sản phẩm Việt Thiên"
                ? "Viet Thien Products"
                : (seo?.title || (locale === "vi" ? "Sản phẩm Việt Thiên" : "Viet Thien Products"))}
            </h1>
            <p className={styles.heroSubtitle}>
              {seo?.summary || (locale === "vi" ? "Giải pháp xanh cho doanh nghiệp" : "Green solutions for businesses")}
            </p>
            {seo?.content && (
              <div 
                className={styles.heroDesc} 
                dangerouslySetInnerHTML={{ __html: seo.content }} 
              />
            )}
          </div>

          <div className={styles.heroDeco}>
            <Image
              src={appendImageUrlFromAPI({ src: seo?.picture || "/images/tra.png", size: "xl" })}
              alt="Tea"
              width={1000}
              height={500}
              className={styles.heroImg}
            />
          </div>
        </div>
        
        <div className={styles.heroBottomSpacer} />
      </section>

      {/* ═══ LISTING HEADER ═══ */}
      <section className={styles.listingHeader}>
        <h2 className={styles.listingTitle}>{dict.product?.title || "Tất cả sản phẩm"}</h2>
        <p className={styles.listingSubtitle}>
          {dict.product?.subTitle || "Khám phá trọn vẹn danh mục sản phẩm đa dạng và chất lượng của Việt Thiên"}
        </p>
      </section>

      {/* ═══ PRODUCT GRID ═══ */}
      <Container fluid>
        <div className={styles.layout}>
          {/* Sidebar */}
          <div className={styles.sidebarCol}>
            <FilterBar
              selectedDmnvts={selectedDmnvts}
              onDmnvtChange={setSelectedDmnvts}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              onReset={handleReset}
              locale={locale}
            />
          </div>

          {/* Main content */}
          <div className={styles.mainCol}>
            {/* Sort bar */}
            <div className={styles.toolbar}>
              <SortSelect value={sortQuery} onChange={setSortQuery} locale={locale} />
              {productCount !== undefined && (
                <span className={styles.count}>
                  {productCount} {locale === "vi" ? "sản phẩm" : "products"}
                </span>
              )}
            </div>

            {/* Products grid */}
            <div className={styles.grid}>
              {isFetched && (!products || products.length === 0) && (
                <div className={styles.empty}>
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ccc"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 15s1.5-2 4-2 4 2 4 2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                  </svg>
                  <p>{dict.collections?.notfound || "Không tìm thấy sản phẩm"}</p>
                </div>
              )}

              {(isLoading ? skeletons : products || []).map(
                (product: any, i: number) => (
                  <div key={product?._id ?? `skeleton-${i}`} className={styles.gridItem}>
                    <ProductCard
                      product={product}
                      isLoading={isLoading}
                    />
                  </div>
                ),
              )}
            </div>

            {/* Pagination */}
            <Pagination
              page={page}
              total={totalPages}
              onChange={setPage}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
