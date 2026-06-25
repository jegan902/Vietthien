"use client";

import React from "react";
import styles from "./sortSelect.module.css";
import { dictionaries, Locale } from "@/utils/i18n";

interface SortSelectProps {
  value: string;
  onChange: (value: string) => void;
  locale?: string;
}

export default function SortSelect({ value, onChange, locale = "vi" }: SortSelectProps) {
  const dict = dictionaries[locale as Locale] || dictionaries.vi;

  const sortOptions = [
    { value: "newest", label: dict.productFilter?.sortOptions?.newest || "Sản phẩm mới nhất" },
    { value: "price-asc", label: dict.productFilter?.sortOptions?.priceAsc || "Giá: Thấp → Cao" },
    { value: "price-desc", label: dict.productFilter?.sortOptions?.priceDesc || "Giá: Cao → Thấp" },
    { value: "name-asc", label: dict.productFilter?.sortOptions?.nameAsc || "Tên: A → Z" },
  ];

  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>{dict.productFilter?.sortBy || "SẮP XẾP THEO:"}</label>
      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
