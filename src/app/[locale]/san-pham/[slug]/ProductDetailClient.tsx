"use client";

import React from "react";
import Container from "@/components/Layouts/Container/Container";
import ProductGallery from "@/components/ProductDetail/ProductGallery";
import ProductInfo from "@/components/ProductDetail/ProductInfo";
import AdditionalInfo from "@/components/ProductDetail/AdditionalInfo";
import { useFetchRelatedProducts } from "@/apis/queryFunctions/productFunctions";
import ProductCard from "@/components/Product/ProductCard";
import AppBreadcrumbs from "@/components/Common/AppBreadcrumbs";
import styles from "./productDetail.module.css";

interface ProductDetailClientProps {
  product: any;
  locale: string;
}

export default function ProductDetailClient({
  product,
  locale,
}: ProductDetailClientProps) {
  const { data: relatedProducts, isLoading: loadingRelated } =
    useFetchRelatedProducts({ ma_nvt: product?.ma_nvt });

  const breadcrumbs = [
    { title: locale === "vi" ? "Trang chủ" : "Home", href: `/${locale}` },
    { title: locale === "vi" ? "Sản phẩm" : "Products", href: `/${locale}/san-pham` },
    { title: product?.ten_vt || "Chi tiết sản phẩm" },
  ];

  return (
    <div className={styles.wrapper}>
      <Container>
        <div className={styles.breadcrumbWrap}>
          <AppBreadcrumbs items={breadcrumbs} />
        </div>

        <div className={styles.mainGrid}>
          {/* Left: Gallery */}
          <div className={styles.galleryCol}>
            <ProductGallery product={product} />
          </div>

          {/* Right: Info */}
          <div className={styles.infoCol}>
            <ProductInfo product={product} />

            {/* Related Products - Mini Sidebar Version */}
            <div className={styles.miniRelated}>
              <h3 className={styles.miniRelatedTitle}>{locale === "vi" ? "Sản phẩm cùng dòng" : "Products in the same line"}</h3>
              <div className={styles.miniRelatedGrid}>
                {(loadingRelated ? new Array(5).fill(null) : relatedProducts?.slice(0, 5) || []).map(
                  (item: any, i: number) => (
                    <ProductCard key={item?._id || i} product={item} isLoading={loadingRelated} isMini />
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Accordion Sections */}
        <div className={styles.accordionContainer}>
          <AccordionItem title={locale === "vi" ? "Mô tả sản phẩm" : "Product Description"} defaultOpen>
            <div
              className={styles.descriptionContent}
              dangerouslySetInnerHTML={{ __html: product?.mieu_ta || product?.chu_thich || product?.content || "Chưa có mô tả cho sản phẩm này." }}
            />
          </AccordionItem>

          {product?.add_on && product.add_on.length > 0 && (
            <>
              {product.add_on.map((item: any, idx: number) => (
                <AccordionItem key={idx} title={item.title}>
                  <div
                    className={styles.descriptionContent}
                    dangerouslySetInnerHTML={{ __html: item.content }}
                  />
                </AccordionItem>
              ))}
            </>
          )}
        </div>
      </Container>
    </div>
  );
}

function AccordionItem({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  return (
    <div className={`${styles.accordionItem} ${isOpen ? styles.isOpen : ""}`}>
      <button className={styles.accordionHeader} onClick={() => setIsOpen(!isOpen)}>
        <span className={styles.accordionTitle}>{title}</span>
        <span className={styles.accordionIcon}>{isOpen ? "−" : "+"}</span>
      </button>
      <div className={styles.accordionContent}>
        <div className={styles.accordionInner}>
          {children}
        </div>
      </div>
    </div>
  );
}
