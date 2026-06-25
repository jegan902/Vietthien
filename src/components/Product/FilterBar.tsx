"use client";

import React, { useState, useMemo } from "react";
import { useFetchDmnvts } from "@/apis/queryFunctions/categoryFunctions";
import styles from "./filterBar.module.css";
import { dictionaries, Locale } from "@/utils/i18n";
import { useFetchAppInfo } from "@/apis/queryFunctions/appInfo";

import {
  ChevronDown,
  Leaf,
  Coffee,
  Sprout,
  CupSoda,
  Droplet,
  Phone,
  Mail,
  Clock,
  Utensils
} from "lucide-react";

interface FilterBarProps {
  selectedDmnvts: string[];
  onDmnvtChange: (ids: string[]) => void;
  priceRange: { min?: number; max?: number };
  onPriceChange: (range: { min?: number; max?: number }) => void;
  onReset: () => void;
  locale?: string;
}

export default function FilterBar({
  selectedDmnvts,
  onDmnvtChange,
  priceRange,
  onPriceChange,
  onReset,
  locale = "vi",
}: FilterBarProps) {
  const dict = dictionaries[locale as Locale] || dictionaries.vi;
  const { data: dmnvts } = useFetchDmnvts({
    condition: { shared: true, status: true },
  });

  const { data: appInfo } = useFetchAppInfo();

  const categories = (dmnvts || []).filter((item: any) => item?.ma_nganh_hang);

  // Grouping Logic for the new UI
  const groupedCategories = useMemo(() => {
    const groups = [
      { key: "tea", name: dict.productFilter?.categories?.tea || "Trà", icon: <Leaf size={12} />, keywords: ["trà"] },
      { key: "coffee", name: dict.productFilter?.categories?.coffee || "Cà phê", icon: <Coffee size={12} />, keywords: ["cafe", "cà phê"] },
      { key: "agriculture", name: dict.productFilter?.categories?.agriculture || "Nông sản", icon: <Sprout size={12} />, keywords: ["gạo", "đậu", "ớt", "tiêu", "nông sản"] },
      { key: "beverages", name: dict.productFilter?.categories?.beverages || "Nước giải khát", icon: <CupSoda size={12} />, keywords: ["nước", "giải khát", "lon"] },
      { key: "oil", name: dict.productFilter?.categories?.oil || "Dầu ăn", icon: <Droplet size={12} />, keywords: ["dầu", "dầu ăn"] },
      { key: "processedFood", name: dict.productFilter?.categories?.processedFood || "Thực phẩm chế biến", icon: <Utensils size={12} />, keywords: ["phở", "bún", "miến", "bánh tráng", "chế biến"] },
    ];

    return groups.map(group => ({
      ...group,
      items: categories.filter((cat: any) => {
        const name = (cat.ten_nvt || cat.ten_nganh_hang || "").toLowerCase();
        return group.keywords.some(k => name.includes(k));
      })
    })).filter(group => group.items.length > 0);

  }, [categories, dict]);

  const toggleCategory = (id: string) => {
    if (selectedDmnvts.includes(id)) {
      onDmnvtChange(selectedDmnvts.filter((d) => d !== id));
    } else {
      onDmnvtChange([...selectedDmnvts, id]);
    }
  };

  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);

  const toggleGroup = (groupName: string) => {
    setExpandedGroups(prev =>
      prev.includes(groupName) ? prev.filter(g => g !== groupName) : [...prev, groupName]
    );
  };

  return (
    <aside className={styles.sidebar}>
      {/* ═══ CATEGORY BOX ═══ */}
      <div className={styles.filterCard}>
        <div className={styles.cardHeader}>
          <span>{dict.productFilter?.categoryTitle || "DANH MỤC SẢN PHẨM"}</span>
          <Leaf size={18} className={styles.headerIcon} />
        </div>
        <div className={styles.cardBody}>
          {groupedCategories.map((group) => (
            <div key={group.name} className={styles.groupContainer}>
              <button
                className={`${styles.groupRow} ${expandedGroups.includes(group.name) ? styles.activeGroup : ""}`}
                onClick={() => toggleGroup(group.name)}
              >
                <div className={styles.groupMain}>
                  <span className={styles.categoryIcon}>{group.icon}</span>
                  <span className={styles.groupName}>{group.name}</span>
                </div>
                {group.items.length > 0 && (
                  <ChevronDown size={14} className={`${styles.chevron} ${expandedGroups.includes(group.name) ? styles.expanded : ""}`} />
                )}
              </button>

              {expandedGroups.includes(group.name) && group.items.length > 0 && (
                <div className={styles.subItems}>
                  {group.items.map((cat: any) => (
                    <button
                      key={cat._id}
                      className={`${styles.subItem} ${selectedDmnvts.includes(cat._id) ? styles.selectedSub : ""}`}
                      onClick={() => toggleCategory(cat._id)}
                    >
                      <span className={styles.subItemLabel}>{cat.ten_nvt || cat.ten_nganh_hang}</span>
                      {selectedDmnvts.includes(cat._id) && <span className={styles.checkMark}>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ═══ SUPPORT BOX ═══ */}
      <div className={styles.supportCard}>
        <h4 className={styles.supportTitle}>{dict.productFilter?.supportTitle || "HỖ TRỢ KHÁCH HÀNG"}</h4>
        <div className={styles.supportList}>
          <div className={styles.supportItem}>
            <Phone size={10} className={styles.supportIcon} />
            <span className={styles.supportValue}> {appInfo?.phone}</span>
          </div>
          <div className={styles.supportItem}>
            <Mail size={10} className={styles.supportIcon} />
            <span className={styles.supportValue}> {appInfo?.email}</span>
          </div>
          <div className={styles.supportItem}>
            <Clock size={10} className={styles.supportIcon} />
            <div className={styles.supportHours}>
              <span>{dict.productFilter?.workingDays || "Monday - Saturday"}</span>
              <span>{dict.productFilter?.workingHours || "8:00 - 17:00"}</span>
            </div>
          </div>
        </div>
        <div className={styles.supportDeco}>
          <img src="/images/tea_deco_3.png" className={styles.leafImg} />
        </div>
      </div>
    </aside>
  );
}
