"use client";

import React, { useState, useEffect } from "react";

import ProductIntroSection from "@/components/Product/ProductIntroSection";
import { parseStructuredListFromHTML } from "@/utils/stripHTML";
import styles from "./introduction.module.css";
import { useFetchProducts } from "@/apis/queryFunctions/productFunctions";
import ProductCard from "@/components/Product/ProductCard";

import FullPageSection from "@/components/FullPageCom/FullPageSection";

import FullPageContainer from "@/components/FullPageCom/FullPageContainer";

interface ProductIntroductionClientProps {
  data: any;
  locale: string;
  slug: string;
}

function getLocalizedTitle(title: string, slug: string, locale: string): string {
  if (locale !== "en") return title;

  const titleLower = (title || "").toLowerCase();
  const slugLower = (slug || "").toLowerCase();

  if (slugLower.includes("ca-phe") || slugLower.includes("coffee") || titleLower.includes("cà phê") || titleLower.includes("coffee")) {
    return "Viet Thien Coffee";
  }
  if (slugLower.includes("tra") || slugLower.includes("tea") || titleLower.includes("trà") || titleLower.includes("tea")) {
    return "Viet Thien Tea";
  }
  if (slugLower.includes("nong-san") || slugLower.includes("agriculture") || titleLower.includes("nông sản") || titleLower.includes("agriculture")) {
    return "Viet Thien Agricultural Products";
  }
  if (slugLower.includes("nuoc-giai-khat") || slugLower.includes("beverage") || titleLower.includes("giải khát") || titleLower.includes("beverage")) {
    return "Viet Thien Beverages";
  }
  if (slugLower.includes("dau-an") || slugLower.includes("oil") || titleLower.includes("dầu ăn") || titleLower.includes("oil")) {
    return "Viet Thien Cooking Oil";
  }
  if (slugLower.includes("thuc-pham") || slugLower.includes("food") || titleLower.includes("thực phẩm") || titleLower.includes("food")) {
    return "Viet Thien Processed Food";
  }

  return "Viet Thien Products";
}

function getLocalizedCategoryName(name: string, locale: string): string {
  if (locale !== "en") return name;
  const lower = name.toLowerCase().trim();

  // Coffee categories
  if (lower.includes("hòa tan") || lower.includes("hoa tan")) return "Instant Coffee";
  if (lower.includes("nhân xanh") || lower.includes("nhan xanh")) return "Green Coffee Beans";
  if (lower.includes("đặc chế") || lower.includes("dac che")) return "Specialty Coffee";
  if (lower.includes("rang mộc") || lower.includes("rang moc")) return "Roasted Coffee";
  if (lower.includes("rang xay")) return "Ground Coffee";

  // Tea categories
  if (lower.includes("túi lọc") || lower.includes("tui loc")) return "Tea Bags";
  if (lower.includes("oolong") || lower.includes("ô long") || lower.includes("o long")) return "Oolong Tea";
  if (lower.includes("thái nguyên") || lower.includes("thai nguyen")) return "Thai Nguyen Tea";
  if (lower.includes("trà sen") || lower.includes("tra sen")) return "Lotus Tea";
  if (lower.includes("trà lài") || lower.includes("trà nhài") || lower.includes("nhài") || lower.includes("lài")) return "Jasmine Tea";
  if (lower.includes("thảo mộc") || lower.includes("thao moc")) return "Herbal Tea";
  if (lower.includes("trà hoa") || lower.includes("tra hoa")) return "Flower Tea";
  if (lower.includes("trà xanh") || lower.includes("tra xanh")) return "Green Tea";
  if (lower.includes("trà đen") || lower.includes("tra den")) return "Black Tea";
  if (lower.includes("sâm dứa") || lower.includes("sam dua")) return "Pandan Ginseng Tea";
  if (lower.includes("trà bắc") || lower.includes("tra bac")) return "Northern Tea";

  // Cooking Oil categories
  if (lower.includes("dầu cọ") || lower.includes("dau co")) return "Palm Oil";

  // Beverage categories
  if (lower.includes("nước ép") || lower.includes("nuoc ep")) return "Fruit Juice";

  // Agricultural categories
  if (lower.includes("đậu") || lower.includes("dau")) return "Beans";
  if (lower.includes("tiêu") || lower.includes("tieu")) return "Peppers";
  if (lower.includes("nông sản khác") || lower.includes("nong san khac")) return "Other Agricultural Products";

  return name;
}

export default function ProductIntroductionClient({ data, locale, slug }: ProductIntroductionClientProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [page, setPage] = useState(1);
  const pageSize = 16; // 4 rows * 4 columns

  // Reset page when tab changes
  useEffect(() => {
    setPage(1);
  }, [activeTab]);

  if (!data) return null;

  // 1. Get info slides (brands)
  const introData = data.add_on_data || [];

  // 2. Get main title and decorations from add_on_data_2
  const titleDataRaw = data.add_on_data_2?.[0] || {};
  const titleData = {
    ...titleDataRaw,
    title: getLocalizedTitle(titleDataRaw.title, slug, locale),
  };

  // 3. Parse category groups from content field
  const rawCategoryGroups = parseStructuredListFromHTML<{ id: string; name: string; color: string }>(data?.content, {
    itemDelimiter: "***",
    fieldDelimiter: "::",
    fields: ["id", "name", "color"] as const,
  }) || [];

  // 4. Fetch actual products - Increase limit to 1000 to see all categories
  const categoryIds = rawCategoryGroups.map(cat => String(cat.id).trim());
  const { data: rawProducts = [] } = useFetchProducts({
    limit: 1000, 
    condition: { 
      ma_nvt: { $in: categoryIds } 
    } 
  });


  // 4.1. Intelligent filter to prevent cross-category leaks
  const products = rawProducts.filter((p: any) => {
    const name = String(p.ten_vt || "").toLowerCase();
    const pageTitle = String(titleData.title || "").toLowerCase();
    
    // If we are NOT on a Coffee page, exclude products with "coffee" keywords
    if (!pageTitle.includes("cà phê") && !pageTitle.includes("coffee")) {
      if (name.includes("cà phê") || name.includes("coffee")) return false;
    }
    
    // If we are NOT on a Tea page, exclude products with "tea/trà" keywords (optional safety)
    if (!pageTitle.includes("trà") && !pageTitle.includes("tea")) {
       if (name.includes("trà ") || name.includes(" trà")) return false;
    }
    
    // Check if ma_nvt matches our list
    const pMaNvt = String(p.ma_nvt).trim();
    return categoryIds.includes(pMaNvt);
  });

  // 5. Filter valid category groups (only those with products)
  const categoryGroups = rawCategoryGroups.filter(cat => {
    const chipCatId = String(cat.id).trim();
    return products.some((p: any) => String(p.ma_nvt).trim() === chipCatId);
  });

  // 6. Filter products based on activeTab
  const filteredProducts = activeTab === "all" 
    ? products 
    : products.filter((p: any) => String(p.ma_nvt).trim() === String(activeTab).trim());

  // 7. Paginate logic
  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const paginatedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

  const handlePageInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const val = parseInt((e.target as HTMLInputElement).value);
      if (val >= 1 && val <= totalPages) {
        setPage(val);
      }
    }
  };

  return (
    <main className={styles.main}>
      {/* 1. Intro Section */}
      <ProductIntroSection
        apiData={introData}
        mainTitle={titleData.title}
        decoLeft={titleData.picture}
        decoRight={titleData.picture_2}
        mainDeco={titleData.picture_3}
      />


      {/* 2. Collection Section */}
      {(categoryGroups.length > 0 || products.length > 0) && (
        <section className={styles.collectionSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                {locale === "vi" ? "TẤT CẢ" : "ALL"} {titleData.title || (locale === "vi" ? "SẢN PHẨM" : "PRODUCTS")}
              </h2>
              <p className={styles.sectionDesc}>
                {locale === "vi"
                  ? `Khám phá trọn vẹn danh mục sản phẩm ${titleData.title?.toLowerCase() || "đa dạng"} chất lượng của Việt Thiên`
                  : `Explore the full range of diverse and quality ${titleData.title?.toLowerCase() || "products"} from Viet Thien`}
              </p>

              
              {categoryGroups.length > 0 && (
                <div className={styles.categoryTabs}>
                  <button 
                    className={`${styles.tabBtn} ${activeTab === "all" ? styles.activeTab : ""}`}
                    onClick={() => setActiveTab("all")}
                  >
                    {locale === "vi" ? "Tất cả" : "All"}
                  </button>
                  {categoryGroups.map((cat: any) => (
                    <button
                      key={cat.id}
                      className={`${styles.tabBtn} ${activeTab === cat.id ? styles.activeTab : ""}`}
                      style={{ '--cat-color': cat.color } as any}
                      onClick={() => setActiveTab(cat.id)}
                    >
                      {getLocalizedCategoryName(cat.name, locale)}
                    </button>
                  ))}
                </div>
              )}
            </div>


            {/* Product Grid */}
            <div className={styles.productGrid}>
              {paginatedProducts.map((product: any) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Pagination UI matching the screenshot */}
            {totalPages > 1 && (
              <div className={styles.paginationContainer}>
                <div className={styles.paginationList}>
                  <button 
                    className={styles.pageBtn} 
                    disabled={page === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                  >
                    {"<"}
                  </button>
                  
                  {[...Array(totalPages)].map((_, i) => {
                    const pageNum = i + 1;
                    // Show first, last, and pages around current
                    if (
                      pageNum === 1 || 
                      pageNum === totalPages || 
                      (pageNum >= page - 1 && pageNum <= page + 1)
                    ) {
                      return (
                        <button
                          key={pageNum}
                          className={`${styles.pageBtn} ${page === pageNum ? styles.activePage : ""}`}
                          onClick={() => setPage(pageNum)}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                    if (pageNum === page - 2 || pageNum === page + 2) {
                      return <span key={pageNum} className={styles.pageDots}>...</span>;
                    }
                    return null;
                  })}

                  <button 
                    className={styles.pageBtn} 
                    disabled={page === totalPages}
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  >
                    {">"}
                  </button>
                </div>

                <div className={styles.pageJump}>
                  <input 
                    type="text" 
                    placeholder={locale === "vi" ? "Trang..." : "Page..."} 
                    className={styles.pageInput}
                    onKeyDown={handlePageInput}
                  />
                  <button className={styles.jumpBtn}>{">"}</button>
                </div>

                <div className={styles.pageIndicator}>
                  {page} / {totalPages}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

    </main>
  );
}



