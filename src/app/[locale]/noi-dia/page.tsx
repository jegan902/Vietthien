"use client";

import React, { useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useHeader } from "@/context/HeaderLayoutContext";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";

// Components
import VietnamMap from "./components/VietnamMap";
import NewsSection from "@/components/Homepage/NewsSection/NewsSection";
import PartnerSection from "@/components/Homepage/PartnerSection/PartnerSection";
import { useFetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import { parseStructuredListFromHTML } from "@/utils/stripHTML";

// Styles
import styles from "./noidia.module.css";

// Icons
import {
  Leaf,
  MapPin,
  Store,
  TrendingUp,
  ShieldCheck,
  Truck,
  ShoppingCart,
  Handshake
} from "lucide-react";

export default function NoiDiaPage() {
  const params = useParams();
  const locale = (params?.locale as "vi" | "en") || "vi";
  const { setHeaderStyle } = useHeader();

  const { data: commonData } = useFetchEcompage("du-lieu-chung-viet-thien", locale);
  const { data: pageData } = useFetchEcompage("trang-noi-dia-viet-thien-1", locale);

  useEffect(() => {
    setHeaderStyle({ transparent: false });
  }, [setHeaderStyle]);

  const parsedData = useMemo(() => {
    const actualData = pageData?.root || pageData;

    const summaryParts = parseStructuredListFromHTML(actualData?.summary).map((item) => item[0]);
    const contentParts = parseStructuredListFromHTML(actualData?.content).map((item) => item[0]);

    // Hero Section parsed values
    const heroTitle = summaryParts[0] || "";
    const words = heroTitle.split(/\s+/);
    const heroTitlePre = words.slice(0, 2).join(" ");
    const heroTitlePost = words.slice(2).join(" ");

    const heroDesc = summaryParts[1] || "";
    const heroStat1Num = summaryParts[2] || "";
    const heroStat1Unit = summaryParts[3] || "";
    const heroStat1Label = summaryParts[4] || "";
    const heroStat2Num = summaryParts[5] || "";
    const heroStat2Unit = summaryParts[6] || "";
    const heroStat2Label = summaryParts[7] || "";
    const heroStat3Num = summaryParts[8] || "";

    const stat3Text = summaryParts[9] || "";
    const match = stat3Text.match(/^(ĐIỂM BÁN|OUTLETS)\s+(.*)$/i) || [null, stat3Text.split(" ")[0] || "", stat3Text.split(" ").slice(1).join(" ")];
    const heroStat3Unit = match[1] || "";
    const heroStat3Label = match[2] || "";

    const heroBottomLabel = summaryParts[10] || "";
    const heroBottomItem1 = summaryParts[11] || "";
    const heroBottomItem2 = summaryParts[12] || "";

    const heroBgImage = actualData?.picture ? appendImageUrlFromAPI({ src: actualData.picture }) : "/images/default_bg.webp";

    // Map labels
    const hoangSaText = contentParts[0] || (locale === "vi" ? "QUẦN ĐẢO HOÀNG SA" : "PARACEL ISLANDS");
    const hoangSaSub = contentParts[1] || (locale === "vi" ? "(VIỆT NAM)" : "(VIETNAM)");
    const truongSaText = contentParts[2] || (locale === "vi" ? "QUẦN ĐẢO TRƯỜNG SA" : "SPRATLY ISLANDS");
    const truongSaSub = contentParts[3] || (locale === "vi" ? "(VIỆT NAM)" : "(VIETNAM)");

    // Distribution Section parsed values
    const distItem = actualData?.add_on_data?.find((item: any) => item.title === "distribution");
    const distSummaryParts = parseStructuredListFromHTML(distItem?.summary).map((item) => item[0]);
    const distC3Parts = parseStructuredListFromHTML(distItem?.content_3).map((item) => item[0]);
    const distC2Parts = parseStructuredListFromHTML(distItem?.content_2).map((item) => item[0]);
    const distCParts = parseStructuredListFromHTML(distItem?.content).map((item) => item[0]);

    const distTitle = distSummaryParts[0] || "";
    const distP1 = distSummaryParts[1] || "";
    const distP2 = distSummaryParts[2] || "";
    const distP3 = distSummaryParts[3] || "";

    const distV1Title = distC3Parts[0] || "";
    const distV2Title = distC3Parts[1] || "";
    const distV3Title = distC3Parts[2] || "";

    const distV1Desc = distC2Parts[0] || "";
    const distV2Desc = distC2Parts[1] || "";
    const distV3Desc = distC2Parts[2] || "";

    const distStat1Num = distCParts[0] || "";
    const distStat1Label = distCParts[1] || "";
    const distStat2Num = distCParts[2] || "";
    const distStat2Label = distCParts[3] || "";

    return {
      heroBgImage,
      heroTitlePre,
      heroTitlePost,
      heroDesc,
      heroStat1Num,
      heroStat1Unit,
      heroStat1Label,
      heroStat2Num,
      heroStat2Unit,
      heroStat2Label,
      heroStat3Num,
      heroStat3Unit,
      heroStat3Label,
      heroBottomLabel,
      heroBottomItem1,
      heroBottomItem2,
      hoangSaText,
      hoangSaSub,
      truongSaText,
      truongSaSub,
      distTitle,
      distP1,
      distP2,
      distP3,
      distV1Title,
      distV1Desc,
      distV2Title,
      distV2Desc,
      distV3Title,
      distV3Desc,
      distStat1Num,
      distStat1Label,
      distStat2Num,
      distStat2Label,
    };
  }, [pageData, locale]);

  // Helper to dynamically highlight milestone statistics keywords
  const renderDistP2 = () => {
    const text = parsedData.distP2;
    if (!text) return null;

    const highlightWords = ["1 triệu sản phẩm", "1 million products", "1 million", "1 triệu"];
    for (const kw of highlightWords) {
      if (text.includes(kw)) {
        const parts = text.split(kw);
        return (
          <>
            {parts[0]}<strong>{kw}</strong>{parts[1]}
          </>
        );
      }
    }
    return text;
  };

  const heroStats = [
    { num: parsedData.heroStat1Num, unit: parsedData.heroStat1Unit, label: parsedData.heroStat1Label, Icon: Leaf },
    { num: parsedData.heroStat2Num, unit: parsedData.heroStat2Unit, label: parsedData.heroStat2Label, Icon: TrendingUp },
    { num: parsedData.heroStat3Num, unit: parsedData.heroStat3Unit, label: parsedData.heroStat3Label, Icon: Store },
  ];

  const coreValues = [
    { title: parsedData.distV1Title, desc: parsedData.distV1Desc, Icon: Leaf },
    { title: parsedData.distV2Title, desc: parsedData.distV2Desc, Icon: ShieldCheck },
    { title: parsedData.distV3Title, desc: parsedData.distV3Desc, Icon: Handshake },
  ];

  return (
    <div className={styles.wrapper}>
      {/* ================= HERO SECTION ================= */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          {parsedData.heroBgImage && (
            <Image
              src={parsedData.heroBgImage}
              alt="Viet Thien Farm Background"
              fill
              priority
              className={styles.heroBgImage}
            />
          )}
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroContainer}>
          {/* Left Hero Content */}
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              {parsedData.heroTitlePre} {parsedData.heroTitlePost}
            </h1>
            <p className={styles.heroDescription}>{parsedData.heroDesc}</p>

            {/* High-fidelity Glassmorphism Stats */}
            <div className={styles.statsList}>
              {heroStats.map(({ num, unit, label, Icon }, i) => (
                <div className={styles.statCard} key={i}>
                  <div className={styles.statIconWrapper}>
                    <Icon size={20} />
                  </div>
                  <div className={styles.statInfo}>
                    <div className={styles.statNumberWrapper}>
                      <span className={styles.statNumber}>{num}</span>
                      <span className={styles.statUnit}>{unit}</span>
                    </div>
                    <span className={styles.statLabel}>{label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Hero Bottom Bar */}
            <div className={styles.heroBottomBar}>
              <div className={styles.bottomBarContainer}>
                <div className={styles.bottomBarTitleGroup}>
                  <Truck className={styles.bottomBarTitleIcon} size={14} />
                  <div className={styles.bottomBarTitle}>{parsedData.heroBottomLabel}</div>
                </div>

                <div className={styles.bottomBarDivider}>|</div>

                <div className={styles.bottomBarItems}>
                  {parsedData.heroBottomItem1 && (
                    <div className={styles.bottomBarBadge}>
                      <ShoppingCart className={styles.bottomBarIcon} size={14} />
                      <span>{parsedData.heroBottomItem1}</span>
                    </div>
                  )}
                  {parsedData.heroBottomItem2 && (
                    <div className={styles.bottomBarBadge}>
                      <Truck className={styles.bottomBarIcon} size={14} />
                      <span>{parsedData.heroBottomItem2}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Map */}
          <div className={styles.mapArea}>
            <VietnamMap
              variant="gold"
              customLabels={{
                hoangSaText: parsedData.hoangSaText,
                hoangSaSub: parsedData.hoangSaSub,
                truongSaText: parsedData.truongSaText,
                truongSaSub: parsedData.truongSaSub,
              }}
            />
          </div>
        </div>
      </section>

      {/* ================= DISTRIBUTION SECTION ================= */}
      <section id="general-trade" className={styles.distributionSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.distributionGrid}>

            {/* Left Content */}
            <div className={styles.distLeft}>
              <h2 className={styles.sectionTitle}>{parsedData.distTitle}</h2>
              <div className={styles.descriptionParagraphs}>
                <p>{parsedData.distP1}</p>
                <p>{renderDistP2()}</p>
                <p>{parsedData.distP3}</p>
              </div>

              {/* Core Values (Horizontal) */}
              <div className={styles.valuesHorizontalList}>
                {coreValues.map(({ title, desc, Icon }, i) => (
                  <div className={styles.valueHorizontalItem} key={i}>
                    <div className={styles.valueCircleIcon}>
                      <Icon size={24} />
                    </div>
                    <span className={styles.valueItemTitle}>{title}</span>
                    <span className={styles.valueItemDesc}>{desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle Map (Green Variant) */}
            <div className={styles.distCenter}>
              <div className={styles.greenMapBox}>
                <VietnamMap
                  variant="green"
                  customLabels={{
                    hoangSaText: parsedData.hoangSaText,
                    hoangSaSub: parsedData.hoangSaSub,
                    truongSaText: parsedData.truongSaText,
                    truongSaSub: parsedData.truongSaSub,
                  }}
                />

                {/* Floating Map Legend Card */}
                <div className={styles.singleStatCard}>
                  <div className={styles.singleStatRow}>
                    <div className={styles.singleStatIconBox}>
                      <Store size={20} />
                    </div>
                    <div className={styles.singleStatTexts}>
                      <span className={styles.singleStatValue}>{parsedData.distStat1Num}</span>
                      <span className={styles.singleStatLabel}>{parsedData.distStat1Label}</span>
                    </div>
                  </div>

                  <div className={styles.singleStatDivider} />

                  <div className={styles.singleStatRow}>
                    <div className={styles.singleStatIconBox}>
                      <MapPin size={20} />
                    </div>
                    <div className={styles.singleStatTexts}>
                      <span className={styles.singleStatValue}>{parsedData.distStat2Num}</span>
                      <span className={styles.singleStatLabel}>{parsedData.distStat2Label}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PARTNERS & CERTIFICATES SECTION ================= */}
      <PartnerSection isActive={true} data={commonData} locale={locale} />

      {/* ================= NEWS SECTION ================= */}
      <NewsSection locale={locale} />
    </div>
  );
}
