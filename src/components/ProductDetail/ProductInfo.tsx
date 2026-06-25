"use client";

import React from "react";
import { formatPriceVND } from "@/utils/formatPrice";
import styles from "./productInfo.module.css";
import Image from "next/image";

interface ProductInfoProps {
  product: any;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const price = product?.gia_ban_le;
  const originalPrice = product?.gia_ban_le0;
  const showOriginal = originalPrice && originalPrice > price;
  
  return (
    <div className={styles.info}>
      <h1 className={styles.title}>{product?.ten_vt || product?.title}</h1>
      
      <div 
        className={styles.shortDesc}
        dangerouslySetInnerHTML={{ 
          __html: product?.mieu_ta || product?.summary || "" 
        }} 
      />

      <div className={styles.priceRow}>
        <span className={styles.label}>Giá bán:</span>
        <span className={styles.price}>{formatPriceVND(price)}</span>
        {showOriginal && (
          <span className={styles.originalPrice}>{formatPriceVND(originalPrice)}</span>
        )}
      </div>

      <div className={styles.specs}>
        <div className={styles.specItem}>
          <span className={styles.specLabel}>Quy cách:</span>
          <span className={styles.specValueBadge}>{product?.ten_dvt || "Thùng"}</span>
        </div>
        <div className={styles.specItem}>
          <span className={styles.specLabel}>Thương hiệu:</span>
          <span className={styles.specValueBadge}>{product?.ten_thuong_hieu || "Việt Thiên"}</span>
        </div>
        <div className={styles.specItem}>
          <span className={styles.specLabel}>Danh mục:</span>
          <span className={styles.specValueBadge}>{product?.ten_nvt || "Đang cập nhật"}</span>
        </div>
      </div>

      <div className={styles.ecomRow}>
        {product?.link_shopee && (
          <a href={product.link_shopee} target="_blank" rel="noopener noreferrer" className={`${styles.ecomBtn} ${styles.shopee}`} title="Shopee">
            <img src="/icons/shopee_logo.png" alt="Shopee" width={24} height={24} />
          </a>
        )}
        {product?.link_tiktok && (
          <a href={product.link_tiktok} target="_blank" rel="noopener noreferrer" className={`${styles.ecomBtn} ${styles.tiktok}`} title="TikTok">
            <img src="/icons/tiktok_logo.png" alt="TikTok" width={24} height={24} />
          </a>
        )}
        {product?.link_lazada && (
          <a href={product.link_lazada} target="_blank" rel="noopener noreferrer" className={`${styles.ecomBtn} ${styles.lazada}`} title="Lazada">
            <img src="/icons/lazada_logo.png" alt="Lazada" width={24} height={24} />
          </a>
        )}
        {product?.link_tiki && (
          <a href={product.link_tiki} target="_blank" rel="noopener noreferrer" className={`${styles.ecomBtn} ${styles.tiki}`} title="Tiki">
            <img src="/icons/tiki_logo.png" alt="Tiki" width={24} height={24} />
          </a>
        )}
      </div>
    </div>
  );
}
