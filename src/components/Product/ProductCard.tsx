"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import { formatPriceVND } from "@/utils/formatPrice";
import slugify from "@/utils/slugify";
import styles from "./productCard.module.css";
import { ShoppingBag } from "lucide-react";
import { useParams } from "next/navigation";
import { dictionaries, Locale } from "@/utils/i18n";

interface ProductCardProps {
  product?: any;
  isLoading?: boolean;
  isMini?: boolean;
}

export default function ProductCard({ product, isLoading, isMini }: ProductCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const params = useParams();
  const locale = (params?.locale as Locale) || "vi";
  const dict = dictionaries[locale] || dictionaries.vi;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isMini) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 7;
    const rotateY = ((x - centerX) / centerX) * 7;






    card.style.setProperty("--rotateX", `${rotateX}deg`);
    card.style.setProperty("--rotateY", `${rotateY}deg`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    card.style.setProperty("--rotateX", `0deg`);
    card.style.setProperty("--rotateY", `0deg`);
  };

  if (isLoading || !product) {
    return (
      <div className={`${styles.card} ${isMini ? styles.mini : ""}`}>
        <div className={`${styles.imageWrap} ${styles.skeleton}`} />
        <div className={styles.info}>
          <div className={`${styles.skeletonText} ${styles.skeletonTitle}`} />
          <div className={`${styles.skeletonText} ${styles.skeletonPrice}`} />
        </div>
      </div>
    );
  }

  const productUrl = `/${locale}/san-pham/${slugify(product?.ten_vt)}-${product?.ma_vt}`;
  const imgSrc = appendImageUrlFromAPI({
    src: product?.picture,
    size: "m",
  });

  const price = product?.gia_ban_le;
  const originalPrice = product?.gia_niem_yet;
  const hasStock = product?.ton_kho_online_hien_tai > 0;
  const weight = product?.don_vi_tinh || product?.weight;
  const discount = originalPrice && price && originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <div
      ref={cardRef}
      className={`${styles.card} ${isMini ? styles.mini : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >

      {/* Badges */}
      <div className={styles.badges}>
        {product?.is_new && (
          <span className={`${styles.badge} ${styles.newBadge}`}>{dict.productCard?.newBadge || "Mới"}</span>
        )}
        {discount > 0 && (
          <span className={`${styles.badge} ${styles.discountBadge}`}>-{discount}%</span>
        )}
        {!hasStock && product?.ton_kho_online_hien_tai !== undefined && (
          <span className={`${styles.badge} ${styles.outOfStockBadge}`}>{dict.productCard?.outOfStockBadge || "Hết hàng"}</span>
        )}
      </div>

      {/* Image Section */}
      <Link href={productUrl} className={styles.imageWrap}>
        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={product?.ten_vt || "Product"}
            fill
            sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, 25vw"
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}
      </Link>

      {/* Info Section */}
      <div className={styles.info}>
        <div className={styles.mainInfo}>
          <Link href={productUrl} className={styles.nameWrap}>
            <h3 className={styles.name}>{product?.ten_vt}</h3>
          </Link>
          <p className={styles.subtitle}>{product?.chu_thich || weight}</p>
        </div>

        <div className={styles.footerRow}>
          <div className={styles.priceCol}>
            <p className={styles.price}>
              {price ? formatPriceVND(price) : (locale === "vi" ? "Liên hệ" : "Contact")}
            </p>
            <Link href={productUrl} className={styles.detailLink}>
              {dict.productCard?.viewDetails || "View Details →"}
            </Link>
          </div>

          <div className={styles.watermark}>
            Vietthien
          </div>

        </div>
      </div>
    </div>
  );
}

