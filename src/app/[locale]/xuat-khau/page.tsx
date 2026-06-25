"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useHeader } from "@/context/HeaderLayoutContext";
import { useFetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import { parseStructuredListFromHTML } from "@/utils/stripHTML";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";

// Styles
import styles from "./export.module.css";

// Icons
import {
  MapPin,
  Maximize2,
  Factory,
  Leaf,
  ShoppingBag,
  Tag,
  Globe,
  Truck,
  Ship,
  Clock,
  TrendingUp,
  Plane,
  CreditCard,
  Calendar,
} from "lucide-react";

// CountUp Component for Banner Stats
interface CountUpProps {
  end: number;
  duration?: number;
  locale: string;
}

const CountUp: React.FC<CountUpProps> = ({ end, duration = 2000, locale }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Easing: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const current = easedProgress * end;
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return (
    <span>
      {Math.floor(count).toLocaleString(locale === "vi" ? "vi-VN" : "en-US")}
    </span>
  );
};


// Custom Stat Icons matching design specification
const ExperienceIcon = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    {/* Laurel Wreath Left branch */}
    <path d="M16 32a12 12 0 0 1-4-9 12 12 0 0 1 7-11" strokeWidth="2" />
    {/* Laurel Leaves Left */}
    <path d="M14 28c-2 0-3.5-1.5-4-3 1 .5 2.5.5 4 3zm-3-6c-1.8-.8-2.8-2.5-3-4.2 1.3 1 2.2 2.5 3 4.2zm2.5-6.5C12 14.3 11.5 12.3 12 10.5c1 1.4 1.5 3.2.5 5zm5-4.5c-.3-1.8-.9-3.5-.5-5.3.6 1.6 1 3.4.5 5.3z" fill="currentColor" stroke="none" />

    {/* Laurel Wreath Right branch */}
    <path d="M32 32a12 12 0 0 0 4-9 12 12 0 0 0-7-11" strokeWidth="2" />
    {/* Laurel Leaves Right */}
    <path d="M34 28c2 0 3.5-1.5 4-3-1 .5-2.5.5-4 3zm3-6c1.8-.8 2.8-2.5 3-4.2-1.3 1-2.2 2.5-3 4.2zm-2.5-6.5c1.5-1.2 2-3.2 1.5-5-1 1.4-1.5 3.2-.5 5zm-5-4.5c.3-1.8.9-3.5.5-5.3-.6 1.6-1 3.4-.5 5.3z" fill="currentColor" stroke="none" />

    {/* Bottom tie */}
    <path d="M22 34l2-3 2 3" strokeWidth="2" />

    {/* Big "1" in the center */}
    <text x="24" y="27" fontSize="15" fontWeight="900" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="system-ui, -apple-system, sans-serif">1</text>
  </svg>
);

const ProductionIcon = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" strokeWidth="2" />
    {/* Coffee Bean outline and fill */}
    <path d="M16 16 C11.5 20.5 11.5 27.5 16 32 C20.5 36.5 27.5 36.5 32 32 C36.5 27.5 36.5 20.5 32 16 C27.5 11.5 20.5 11.5 16 16 Z" fill="currentColor" fillOpacity="0.15" strokeWidth="2" />
    {/* Coffee Bean center crease */}
    <path d="M17 17 C 20 27, 28 21, 31 31" strokeWidth="2" />
  </svg>
);

const CustomersIcon = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" strokeWidth="2" />
    <circle cx="24" cy="18" r="4" fill="currentColor" fillOpacity="0.15" strokeWidth="2" />
    <path d="M17 31c0-3.5 3.5-5 7-5s7 1.5 7 5" strokeWidth="2" />
    <circle cx="17" cy="21" r="3" strokeWidth="1.8" />
    <path d="M12 32c0-2.5 2.5-3.5 5-3.5" strokeWidth="1.8" />
    <circle cx="31" cy="21" r="3" strokeWidth="1.8" />
    <path d="M36 32c0-2.5-2.5-3.5-5-3.5" strokeWidth="1.8" />
  </svg>
);

const GlobeGridIcon = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" strokeWidth="2" />
    <path d="M6 24h36" strokeWidth="2" />
    <path d="M10 14h28" strokeWidth="1.8" />
    <path d="M10 34h28" stroke="currentColor" strokeWidth="1.8" />
    <path d="M24 6c5 0 9 8 9 18s-4 18-9 18s-9-8-9-18s4-18 9-18z" strokeWidth="1.8" />
  </svg>
);

const CountriesPinIcon = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="24" cy="36" rx="12" ry="4" strokeWidth="1.8" />
    <ellipse cx="24" cy="36" rx="6" ry="2" strokeWidth="1.5" />
    <path d="M24 36c5-6 10-11 10-16.5C34 14 29.5 9 24 9S14 14 14 19.5c0 5.5 5 10.5 10 16.5z" fill="currentColor" fillOpacity="0.15" strokeWidth="2.5" />
    <circle cx="24" cy="19" r="3.5" fill="currentColor" strokeWidth="2" />
  </svg>
);

const SackIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C11.17 2 10.5 2.67 10.5 3.5C10.5 3.96 10.71 4.36 11.03 4.63C9.28 5.16 8 6.78 8 8.7C8 9.14 8.08 9.57 8.23 9.97L6.2 18.1C5.87 19.42 6.87 20.7 8.23 20.7H15.77C17.13 20.7 18.13 19.42 17.8 18.1L15.77 9.97C15.92 9.57 16 9.14 16 8.7C16 6.78 14.72 5.16 12.97 4.63C13.29 4.36 13.5 3.96 13.5 3.5C13.5 2.67 12.83 2 12 2ZM10 8.7C10 7.6 10.9 6.7 12 6.7C13.1 6.7 14 7.6 14 8.7C14 9.8 13.1 10.7 12 10.7C10.9 10.7 10 9.8 10 8.7Z" />
  </svg>
);



// TradingView Mini Symbol Overview Widget
const TradingViewWidget: React.FC<{ symbol: string; locale: string; chartHeight?: number }> = ({
  symbol,
  locale,
  chartHeight = 260,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const timer = setTimeout(() => {
      if (!containerRef.current) return;
      containerRef.current.innerHTML = "";

      const widgetContainer = document.createElement("div");
      widgetContainer.className = "tradingview-widget-container";
      widgetContainer.style.width = "100%";
      widgetContainer.style.height = `${chartHeight}px`;

      const widget = document.createElement("div");
      widget.className = "tradingview-widget-container__widget";
      widget.style.width = "100%";
      widget.style.height = "100%";

      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = JSON.stringify({
        symbol,
        width: "100%",
        height: chartHeight,
        locale: locale === "vi" ? "vi" : "en",
        dateRange: "1D",
        colorTheme: "light",
        isTransparent: true,
        autosize: false,
        largeChartUrl: "",
        noTimeScale: false,
      });

      widgetContainer.appendChild(widget);
      widgetContainer.appendChild(script);
      containerRef.current.appendChild(widgetContainer);
    }, 800);

    return () => clearTimeout(timer);
  }, [symbol, locale, chartHeight]);

  return <div ref={containerRef} style={{ width: "100%", height: `${chartHeight}px` }} />;
};

export default function ExportPage() {
  const params = useParams();
  const locale = (params?.locale as "vi" | "en") || "vi";
  const { setHeaderStyle } = useHeader();

  const { data: pageData, isLoading } = useFetchEcompage("trang-xuat-khau-viet-thien-1", locale);

  const certsGridRef = useRef<HTMLDivElement>(null);
  const qcListRef = useRef<HTMLUListElement>(null);

  // Mouse drag scroll effect for certifications grid and quality control cards
  useEffect(() => {
    const enableDragScroll = (slider: HTMLElement | null) => {
      if (!slider) return;

      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      const handleMouseDown = (e: MouseEvent) => {
        isDown = true;
        slider.style.cursor = "grabbing";
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
      };

      const handleMouseLeave = () => {
        isDown = false;
        slider.style.cursor = "grab";
      };

      const handleMouseUp = () => {
        isDown = false;
        slider.style.cursor = "grab";
      };

      const handleMouseMove = (e: MouseEvent) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.5; // scroll speed multiplier
        slider.scrollLeft = scrollLeft - walk;
      };

      // Set initial cursor style
      slider.style.cursor = "grab";

      slider.addEventListener("mousedown", handleMouseDown);
      slider.addEventListener("mouseleave", handleMouseLeave);
      slider.addEventListener("mouseup", handleMouseUp);
      slider.addEventListener("mousemove", handleMouseMove);

      return () => {
        slider.removeEventListener("mousedown", handleMouseDown);
        slider.removeEventListener("mouseleave", handleMouseLeave);
        slider.removeEventListener("mouseup", handleMouseUp);
        slider.removeEventListener("mousemove", handleMouseMove);
      };
    };

    const cleanupCerts = enableDragScroll(certsGridRef.current);
    const cleanupQc = enableDragScroll(qcListRef.current);

    return () => {
      if (cleanupCerts) cleanupCerts();
      if (cleanupQc) cleanupQc();
    };
  }, []);

  // Configure Header transparent false on page load
  useEffect(() => {
    setHeaderStyle({ transparent: false });
  }, [setHeaderStyle]);

  // Gallery Selected Images State for each factory card
  const [selectedGallery, setSelectedGallery] = useState<{ [key: number]: number }>({
    0: 0,
    1: 0,
    2: 0,
  });


  // Active product selector state (0: Robusta, 1: Arabica, 2: Excelsa)
  const [selectedProductIdx, setSelectedProductIdx] = useState<number>(0);

  // Active packaging image for lightbox modal
  const [activePackImage, setActivePackImage] = useState<string | null>(null);

  // Active grade selector state for each product type
  const [selectedGrade, setSelectedGrade] = useState<{ [key: number]: string | null }>({
    0: null,
    1: null,
    2: null,
  });

  const parsedData = useMemo(() => {
    const actualData = pageData?.root || pageData;

    const summaryParts = parseStructuredListFromHTML(actualData?.summary).map((item) => item[0]);
    const contentParts = parseStructuredListFromHTML(actualData?.content).map((item) => item[0]);

    // Section 1: Hero Banner
    const heroSubtitle = summaryParts[0] || "";
    const heroTitle = summaryParts[1] || "";
    const heroDesc = summaryParts[2] || "";
    const heroBgImage = actualData?.picture ? appendImageUrlFromAPI({ src: actualData.picture }) : "";

    // Section 2: Stats
    const parsedStats: { val: number; suffix: string; label: string }[] = [];
    for (let i = 0; i < contentParts.length; i += 2) {
      const valStr = contentParts[i] || "";
      const labelStr = contentParts[i + 1] || "";
      if (valStr && labelStr) {
        const numMatch = valStr.match(/[\d.,]+/);
        const val = numMatch ? parseInt(numMatch[0].replace(/[.,]/g, ""), 10) : 0;
        const suffix = valStr.replace(numMatch ? numMatch[0] : "", "").trim() || "+";
        parsedStats.push({ val, suffix, label: labelStr });
      }
    }

    // Section 3: About Production (add_on_data[0])
    const prodItem = actualData?.add_on_data?.find(
      (item: any) => item.title?.trim().toLowerCase() === "about production"
    ) || actualData?.add_on_data?.[0];

    const prodSubtitle = prodItem?.summary || "";
    const prodTitle = prodItem?.content_3 || "";
    const prodDesc = prodItem?.content_2 || "";

    const prodImage1 = prodItem?.picture ? appendImageUrlFromAPI({ src: prodItem.picture }) : "";
    const prodImage2 = prodItem?.picture_2 ? appendImageUrlFromAPI({ src: prodItem.picture_2 }) : "";
    const prodImage3 = prodItem?.picture_3 ? appendImageUrlFromAPI({ src: prodItem.picture_3 }) : "";

    // Section 4: Factories (from add_on_data items matching "manufacturing")
    const mfgItems = (actualData?.add_on_data || []).filter(
      (item: any) => item.title?.trim().toLowerCase().includes("manufacturing")
    );

    const mfgSubtitle = mfgItems[0]?.summary?.split("***")?.[0] || "";
    const mfgTitle = mfgItems[0]?.summary?.split("***")?.[1] || "";

    const parsedFactories: { num: string; name: string; address: string; area: string; capacity: string; images: string[] }[] = mfgItems.map((item: any, idx: number) => {
      const numStr = `0${idx + 1}`;
      const name = item?.content_3 || "";

      let address = "";
      let area = "";
      let capacity = "";

      if (item?.content_2) {
        const parts = parseStructuredListFromHTML(item.content_2).map(p => p[0]);
        const addrIndex = parts.findIndex(p => p.toLowerCase().includes("địa chỉ") || p.toLowerCase().includes("address"));
        address = addrIndex !== -1 ? parts[addrIndex + 1] : parts[1] || "";

        const areaIndex = parts.findIndex(p => p.toLowerCase().includes("diện tích") || p.toLowerCase().includes("area"));
        area = areaIndex !== -1 ? parts[areaIndex + 1] : parts[3] || "";

        const capIndex = parts.findIndex(p => p.toLowerCase().includes("công suất") || p.toLowerCase().includes("capacity"));
        capacity = capIndex !== -1 ? parts[capIndex + 1] : parts[5] || "";
      }

      const images: string[] = [];
      if (item?.picture) images.push(appendImageUrlFromAPI({ src: item.picture }));
      if (item?.picture_2) images.push(appendImageUrlFromAPI({ src: item.picture_2 }));
      if (item?.picture_3) images.push(appendImageUrlFromAPI({ src: item.picture_3 }));
      if (item?.picture_4) images.push(appendImageUrlFromAPI({ src: item.picture_4 }));

      return {
        num: numStr,
        name,
        address,
        area,
        capacity,
        images,
      };
    });

    // Section 5: Products (add_on_data_2)
    const prodCat0 = actualData?.add_on_data_2?.find((item: any) => item.title?.includes("EXPORT CATEGORIES0"));
    const productsSubtitle = prodCat0?.summary?.split("***")?.[0] || "";
    const productsTitle = prodCat0?.summary?.split("***")?.[1] || prodCat0?.content_2 || "";

    // 1. Robusta specs
    const robustaItem = actualData?.add_on_data_2?.find((item: any) => item.title?.includes("Robusta"));
    const robustaTitle = robustaItem?.summary || "";

    const robLabels = robustaItem ? parseStructuredListFromHTML(robustaItem.content_3).map(p => p[0].replace(/^[🍃\s]+/, "")) : [];
    const robVals = robustaItem ? parseStructuredListFromHTML(robustaItem.content_2).map(p => p[0]) : [];

    const robustaSpecs = robLabels.map((label, lIdx) => {
      const value = lIdx === 0 ? robVals.slice(0, 2).join(", ") : robVals.slice(2).join(", ");
      return { label, value };
    });

    // 2. Arabica specs
    const arabicaItems = (actualData?.add_on_data_2 || []).filter((item: any) => item.title?.includes("Arabica"));
    const arabicaTitle = arabicaItems[0]?.summary || "";
    const arabicaSpecs: { label: string; value: string }[] = arabicaItems.map((item: any) => {
      if (!item?.content_3) return { label: "", value: "" };
      const parts = parseStructuredListFromHTML(item.content_3).map(p => p[0]);
      const label = parts[0]?.replace(/^[🍃\s]+/, "") || "";
      const value = parts.slice(1).join(", ") || "";
      return { label, value };
    });

    // 3. Excelsa specs
    const excelsaItem = actualData?.add_on_data_2?.find((item: any) => item.title?.includes("Excelsa"));
    const excelsaTitle = excelsaItem?.summary || "";
    const excLabels = excelsaItem ? parseStructuredListFromHTML(excelsaItem.content_3).map(p => p[0].replace(/^[🍃\s]+/, "")) : [];
    const excVals = excelsaItem ? parseStructuredListFromHTML(excelsaItem.content_2).map(p => p[0]) : [];
    const excelsaSpecs = excLabels.map((label, lIdx) => {
      const value = lIdx === 0 ? excVals.slice(0, 2).join(", ") : excVals.slice(2).join(", ");
      return { label, value };
    });

    // Section 6: Export Standards & Quality Commitment (add_on_data_3[0])
    const stdItem = actualData?.add_on_data_3?.find((item: any) => item.title?.includes("EXPORT STANDARDS")) || actualData?.add_on_data_3?.[0];
    const stdSubtitle = stdItem?.summary?.split("***")?.[0] || "";
    const stdTitle = stdItem?.summary?.split("***")?.[1] || "";

    const stdC3Parts = stdItem ? parseStructuredListFromHTML(stdItem.content_3).map(p => p[0]) : [];
    const qcTitle = stdC3Parts[0] || "";
    const qcDesc = stdC3Parts[1] || "";
    const certTitle = stdC3Parts[2] || "";
    const certDesc = stdC3Parts[3] || "";

    const qcBullets = stdItem ? parseStructuredListFromHTML(stdItem.content_2).map(p => p[0]) : [];

    // Section 7: Specifications & Packaging (add_on_data_3[1])
    const pkgItem = actualData?.add_on_data_3?.find((item: any) => item.title?.includes("SPECIFICATIONS")) || actualData?.add_on_data_3?.[1];
    const pkgSubtitle = pkgItem?.summary?.split("***")?.[0] || "";
    const pkgTitle = pkgItem?.summary?.split("***")?.[1] || "";
    const pkgDesc = pkgItem?.content_3 || "";

    const pkgC2Parts = pkgItem ? parseStructuredListFromHTML(pkgItem.content_2).map(p => p[0]) : [];
    const packages: { title: string; text: string; img: string }[] = [];
    for (let i = 0; i < pkgC2Parts.length; i += 2) {
      const title = pkgC2Parts[i] || "";
      const text = pkgC2Parts[i + 1] || "";
      let img = "";
      if (i === 0 && pkgItem?.picture) img = appendImageUrlFromAPI({ src: pkgItem.picture });
      else if (i === 2 && pkgItem?.picture_2) img = appendImageUrlFromAPI({ src: pkgItem.picture_2 });
      else if (i === 4 && pkgItem?.picture_3) img = appendImageUrlFromAPI({ src: pkgItem.picture_3 });
      else if (i === 6 && pkgItem?.picture_4) img = appendImageUrlFromAPI({ src: pkgItem.picture_4 });

      if (title || text) {
        packages.push({ title, text, img });
      }
    }

    // Section 8: Terms of Trade (add_on_data_3[2])
    const tradeItem = actualData?.add_on_data_3?.find((item: any) => item.title?.includes("TERMS")) || actualData?.add_on_data_3?.[2];
    const tradeSubtitle = tradeItem?.summary?.split("***")?.[0] || "";
    const tradeTitle = tradeItem?.summary?.split("***")?.[1] || "";

    const tradeC3Parts = tradeItem ? parseStructuredListFromHTML(tradeItem.content_3).map(p => p[0]) : [];
    const paymentTitle = tradeC3Parts[0] || "";
    const ttTitle = tradeC3Parts[1] || "";
    const ttDesc = tradeC3Parts[2] || "";
    const lcTitle = tradeC3Parts[3] || "";
    const lcDesc = tradeC3Parts[4] || "";
    const prodTimeTitle = tradeC3Parts[5] || "";
    const prodTimeVal = tradeC3Parts[6] || "";

    const tradeC2Parts = tradeItem ? parseStructuredListFromHTML(tradeItem.content_2).map(p => p[0]) : [];
    const deliveryTimesTitle = tradeC2Parts[0] || "";
    const deliveryTimes: { region: string; days: string }[] = [];
    for (let i = 1; i < tradeC2Parts.length; i += 2) {
      const region = tradeC2Parts[i] || "";
      const days = tradeC2Parts[i + 1] || "";
      if (region || days) {
        deliveryTimes.push({ region, days });
      }
    }

    // Section 9: World Market / Global Price (add_on_data_3[3])
    const marketItem = actualData?.add_on_data_3?.find((item: any) => item.title?.includes("GLOBAL")) || actualData?.add_on_data_3?.[3];
    const marketSubtitle = marketItem?.summary || "";
    const marketTitle = marketItem?.content_3 || "";
    const marketDesc = marketItem?.content_2 || "";

    return {
      heroSubtitle,
      heroTitle,
      heroDesc,
      heroBgImage,
      parsedStats,
      prodSubtitle,
      prodTitle,
      prodDesc,
      prodImage1,
      prodImage2,
      prodImage3,
      mfgSubtitle,
      mfgTitle,
      parsedFactories,
      productsTitle,
      productsSubtitle,
      robustaTitle,
      robustaSpecs,
      arabicaTitle,
      arabicaSpecs,
      excelsaTitle,
      excelsaSpecs,
      robVals,
      excVals,
      robustaItem,
      excelsaItem,
      arabicaItems,
      prodCat0,
      stdSubtitle,
      stdTitle,
      qcTitle,
      qcDesc,
      certTitle,
      certDesc,
      qcBullets,
      pkgSubtitle,
      pkgTitle,
      pkgDesc,
      packages,
      tradeSubtitle,
      tradeTitle,
      paymentTitle,
      ttTitle,
      ttDesc,
      lcTitle,
      lcDesc,
      prodTimeTitle,
      prodTimeVal,
      deliveryTimesTitle,
      deliveryTimes,
      marketSubtitle,
      marketTitle,
      marketDesc
    };
  }, [pageData, locale]);

  const getDynamicProductImage = (productIdx: number, gradeVal: string | null): string => {
    const getCategoryFallback = () => {
      if (productIdx === 0 && parsedData.prodCat0?.picture) return appendImageUrlFromAPI({ src: parsedData.prodCat0.picture });
      if (productIdx === 1 && parsedData.prodCat0?.picture_2) return appendImageUrlFromAPI({ src: parsedData.prodCat0.picture_2 });
      if (productIdx === 2 && parsedData.prodCat0?.picture_3) return appendImageUrlFromAPI({ src: parsedData.prodCat0.picture_3 });
      return "";
    };

    if (!gradeVal) {
      return getCategoryFallback();
    }

    const parts = gradeVal.split("_");
    const specIdx = parseInt(parts[0], 10);
    const trimmedVal = parts.slice(1).join("_").trim();

    if (productIdx === 0) {
      const valIdx = parsedData.robVals.indexOf(trimmedVal);
      if (valIdx !== -1) {
        const fieldName = valIdx === 0 ? "picture" : `picture_${valIdx + 1}`;
        const imgPath = parsedData.robustaItem?.[fieldName];
        if (imgPath) return appendImageUrlFromAPI({ src: imgPath });
      }
    } else if (productIdx === 1) {
      const item = parsedData.arabicaItems[specIdx];
      if (item) {
        const parts = parseStructuredListFromHTML(item.content_3).map(p => p[0]);
        const valIdx = parts.slice(1).findIndex(p => p.trim() === trimmedVal);
        if (valIdx !== -1) {
          const fieldName = valIdx === 0 ? "picture" : `picture_${valIdx + 1}`;
          const imgPath = item[fieldName];
          if (imgPath) return appendImageUrlFromAPI({ src: imgPath });
        }
      }
    } else if (productIdx === 2) {
      const valIdx = parsedData.excVals.indexOf(trimmedVal);
      if (valIdx !== -1) {
        const fieldName = `picture_${valIdx + 2}`;
        const imgPath = parsedData.excelsaItem?.[fieldName];
        if (imgPath) return appendImageUrlFromAPI({ src: imgPath });
      }
    }

    return getCategoryFallback();
  };

  const renderProductionText = (text: string) => {
    if (!text) return null;
    const sentences = text.split(/(?<=\.)\s+/);
    return sentences.map((sentence, idx) => {
      let formatted = sentence;
      const replacements = [
        "300 ha", "300 hectares",
        "100 hộ nông dân", "100 coffee farming households",
        "3 nhà máy", "3 green coffee processing and production factories", "3 green coffee processing & production factories"
      ];
      replacements.forEach(term => {
        if (formatted.includes(term)) {
          formatted = formatted.replace(term, `<strong>${term}</strong>`);
        }
      });
      return (
        <p
          key={idx}
          dangerouslySetInnerHTML={{ __html: formatted }}
        />
      );
    });
  };

  const handleThumbnailClick = (factoryIdx: number, imgIdx: number) => {
    setSelectedGallery((prev) => ({
      ...prev,
      [factoryIdx]: imgIdx,
    }));
  };

  const statIcons = [
    () => <ExperienceIcon />,
    () => <ProductionIcon />,
    () => <CustomersIcon />,
    () => <GlobeGridIcon />,
    () => <CountriesPinIcon />
  ];

  // if (isLoading || !pageData) {
  //   return (
  //     <div className={styles.loadingContainer}>
  //       <div className={styles.spinner} />
  //       <div className={styles.loadingText}>
  //         {locale === "vi" ? "ĐANG TẢI DỮ LIỆU..." : "LOADING DATA..."}
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className={styles.wrapper}>
      {/* ================= SECTION 1: HERO BANNER ================= */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          {parsedData.heroBgImage && (
            <Image
              src={parsedData.heroBgImage}
              alt="Viet Thien Coffee Export Vessel Background"
              fill
              priority
              className={styles.heroBgImage}
            />
          )}
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <span className={styles.heroSubtitle}>{parsedData.heroSubtitle}</span>
            <h1 className={styles.heroTitle}>{parsedData.heroTitle}</h1>
            <p className={styles.heroDescription}>{parsedData.heroDesc}</p>
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsBar}>

            {parsedData.parsedStats.map((stat, idx) => {
              const IconComponent = statIcons[idx] || statIcons[idx % statIcons.length] || (() => null);
              return (
                <div key={idx} className={styles.statCard}>
                  <div className={styles.statIconWrapper}>
                    <IconComponent />
                  </div>
                  <div className={styles.statNumberWrapper}>
                    <div className={styles.statNumber}>
                      <CountUp end={stat.val} locale={locale} />{stat.suffix}
                    </div>
                    <div className={styles.statLabelVi} translate="no">{stat.label}</div>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ================= SECTION 3: VỀ SẢN XUẤT ================= */}
      <section className={styles.productionSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>
              {parsedData.prodSubtitle}
            </span>
            <h2 className={styles.sectionTitle}>
              <Leaf className={styles.titleIcon} size={28} style={{ marginRight: '8px', verticalAlign: 'middle', display: 'inline-block' }} />
              {parsedData.prodTitle}
            </h2>
          </div>

          <div className={styles.productionGrid}>
            <div className={styles.productionLeft}>
              <div className={styles.productionText}>
                {renderProductionText(parsedData.prodDesc)}
              </div>
            </div>

            <div className={styles.productionRight}>
              {/* Horizontal grid with diagonal cut layout */}
              <div className={styles.horizontalImageGrid}>
                <div className={styles.horizontalImgCol1}>
                  {parsedData.prodImage1 && (
                    <Image
                      src={parsedData.prodImage1}
                      alt="Viet Thien Coffee Processing Farm"
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className={styles.gridImage}
                    />
                  )}
                </div>
                <div className={styles.horizontalImgCol2}>
                  {parsedData.prodImage2 && (
                    <Image
                      src={parsedData.prodImage2}
                      alt="Viet Thien High capacity roasting machine"
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className={styles.gridImage}
                    />
                  )}
                </div>
                <div className={styles.horizontalImgCol3}>
                  {parsedData.prodImage3 && (
                    <Image
                      src={parsedData.prodImage3}
                      alt="Modern green coffee production line"
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className={styles.gridImage}
                    />
                  )}
                </div>
                <svg className={styles.diagonalDividerSvg} viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="78" y1="0" x2="73" y2="100" stroke="#ffffff" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: HỆ THỐNG 3 NHÀ MÁY ================= */}
      <section className={styles.factorySection}>
        <div className={styles.container}>
          <div className={styles.factoryHeader}>
            <span className={styles.sectionSubtitle}>
              {parsedData.mfgSubtitle}
            </span>
            <h2 className={styles.sectionTitle}>{parsedData.mfgTitle}</h2>
          </div>

          <div className={styles.factoryGrid}>
            {parsedData.parsedFactories.map((factory, factoryIdx) => {
              const activeImgIdx = selectedGallery[factoryIdx] || 0;
              const activeImgId = factory.images[activeImgIdx];

              return (
                <div key={factoryIdx} className={styles.factoryCard}>
                  <div className={styles.cardHeader}>
                    <h3 className={styles.cardTitle}>{factory.name}</h3>
                    <span className={styles.cardNumber}>{factory.num}</span>
                  </div>

                  {/* Factory Main Image Area */}
                  <div className={styles.cardImageArea}>
                    {activeImgId && (
                      <Image
                        src={activeImgId}
                        alt={`${factory.name} - View ${activeImgIdx + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className={styles.cardImage}
                      />
                    )}
                  </div>

                  {/* Gallery Thumbnails */}
                  <div className={styles.thumbnailRow}>
                    {factory.images.map((imgId, imgIdx) => (
                      <div
                        key={imgIdx}
                        className={`${styles.thumbnail} ${activeImgIdx === imgIdx ? styles.activeThumbnail : ""
                          }`}
                        onClick={() => handleThumbnailClick(factoryIdx, imgIdx)}
                      >
                        {imgId && (
                          <Image
                            src={imgId}
                            alt={`${factory.name} thumbnail ${imgIdx + 1}`}
                            fill
                            sizes="48px"
                            className={styles.thumbnailImage}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Factory Details */}
                  <div className={styles.cardDetails}>
                    <div className={styles.detailItem}>
                      <MapPin className={styles.detailIcon} size={18} />
                      <div className={styles.detailContent}>
                        <span className={styles.detailLabel}>
                          {locale === "vi" ? "Địa chỉ:" : "Address:"}
                        </span>
                        <span className={styles.detailValue} translate="no">{factory.address}</span>
                      </div>
                    </div>

                    <div className={styles.detailItem}>
                      <Maximize2 className={styles.detailIcon} size={18} />
                      <div className={styles.detailContent}>
                        <span className={styles.detailLabel}>
                          {locale === "vi" ? "Diện tích:" : "Area:"}
                        </span>
                        <span className={styles.detailValue} translate="no">{factory.area}</span>
                      </div>
                    </div>

                    <div className={styles.detailItem}>
                      <Factory className={styles.detailIcon} size={18} />
                      <div className={styles.detailContent}>
                        <span className={styles.detailLabel}>
                          {locale === "vi" ? "Công suất:" : "Capacity:"}
                        </span>
                        <span className={styles.detailValue} translate="no">{factory.capacity}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: SẢN PHẨM CÀ PHÊ VIỆT THIÊN ================= */}
      <section className={styles.productsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>{parsedData.productsSubtitle}</span>
            <h2 className={styles.sectionTitle}>{parsedData.productsTitle}</h2>
          </div>

          {/* Coffee Type Selector Tabs */}
          <div className={styles.productTabsSelector}>
            {[
              { idx: 0, name: "Robusta", num: "01" },
              { idx: 1, name: "Arabica", num: "02" },
              { idx: 2, name: "Excelsa", num: "03" }
            ].map((tab) => (
              <button
                key={tab.idx}
                className={`${styles.productTabSelectBtn} ${selectedProductIdx === tab.idx ? styles.activeProductTabSelectBtn : ""
                  }`}
                onClick={() => setSelectedProductIdx(tab.idx)}
              >
                <span className={styles.productTabNum}>{tab.num}</span>
                <span className={styles.productTabName}>{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Selected Product Layout Container */}
          <div className={styles.activeProductContainer}>
            {selectedProductIdx === 0 && (
              <div className={styles.productDetailRow}>
                {/* Left Column: Specifications */}
                <div className={styles.productInfoCol}>
                  <div className={styles.productDetailHeader}>
                    <span className={styles.productDetailNum}>01</span>
                    <h3 className={styles.productDetailTitle}>{parsedData.robustaTitle}</h3>
                  </div>
                  <div className={styles.specsList}>
                    {parsedData.robustaSpecs.map((spec, idx) => (
                      <div key={idx} className={styles.specListItem}>
                        <div className={styles.specHeaderRow}>
                          <span className={styles.bulletIcon}>🍃</span>
                          <strong className={styles.specLabel}>{spec.label}</strong>
                        </div>
                        <div className={styles.specTagsWrapper}>
                          {spec.value.split(',').map((val, vIdx) => {
                            const trimmedVal = val.trim();
                            const stateVal = `${idx}_${trimmedVal}`;
                            const isActive = selectedGrade[0] === stateVal;
                            return (
                              <span
                                key={vIdx}
                                className={`${styles.specTag} ${isActive ? styles.activeSpecTag : ""}`}
                                onClick={() => {
                                  setSelectedGrade(prev => ({
                                    ...prev,
                                    0: isActive ? null : stateVal
                                  }));
                                }}
                              >
                                {trimmedVal}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Right Column: Image Preview */}
                <div className={styles.productMediaCol}>
                  <div className={styles.imageContainer}>
                    {getDynamicProductImage(0, selectedGrade[0]) && (
                      <Image
                        key={getDynamicProductImage(0, selectedGrade[0])}
                        src={getDynamicProductImage(0, selectedGrade[0])}
                        alt="Robusta beans"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={styles.mediaImage}
                      />
                    )}
                  </div>
                </div>
              </div>
            )}

            {selectedProductIdx === 1 && (
              <div className={styles.productDetailRow}>
                {/* Left Column: Specifications */}
                <div className={styles.productInfoCol}>
                  <div className={styles.productDetailHeader}>
                    <span className={styles.productDetailNum}>02</span>
                    <h3 className={styles.productDetailTitle}>{parsedData.arabicaTitle}</h3>
                  </div>
                  <div className={styles.specsList}>
                    {parsedData.arabicaSpecs.map((spec, idx) => (
                      <div key={idx} className={styles.specListItem}>
                        <div className={styles.specHeaderRow}>
                          <span className={styles.bulletIcon}>🍃</span>
                          <strong className={styles.specLabel}>{spec.label}</strong>
                        </div>
                        <div className={styles.specTagsWrapper}>
                          {spec.value.split(',').map((val, vIdx) => {
                            const trimmedVal = val.trim();
                            const stateVal = `${idx}_${trimmedVal}`;
                            const isActive = selectedGrade[1] === stateVal;
                            return (
                              <span
                                key={vIdx}
                                className={`${styles.specTag} ${isActive ? styles.activeSpecTag : ""}`}
                                onClick={() => {
                                  setSelectedGrade(prev => ({
                                    ...prev,
                                    1: isActive ? null : stateVal
                                  }));
                                }}
                              >
                                {trimmedVal}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Right Column: Image Preview */}
                <div className={styles.productMediaCol}>
                  <div className={styles.imageContainer}>
                    {getDynamicProductImage(1, selectedGrade[1]) && (
                      <Image
                        key={getDynamicProductImage(1, selectedGrade[1])}
                        src={getDynamicProductImage(1, selectedGrade[1])}
                        alt="Arabica beans"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={styles.mediaImage}
                      />
                    )}
                  </div>
                </div>
              </div>
            )}

            {selectedProductIdx === 2 && (
              <div className={styles.productDetailRow}>
                {/* Left Column: Specifications */}
                <div className={styles.productInfoCol}>
                  <div className={styles.productDetailHeader}>
                    <span className={styles.productDetailNum}>03</span>
                    <h3 className={styles.productDetailTitle}>{parsedData.excelsaTitle}</h3>
                  </div>
                  <div className={styles.specsList}>
                    {parsedData.excelsaSpecs.map((spec, idx) => (
                      <div key={idx} className={styles.specListItem}>
                        <div className={styles.specHeaderRow}>
                          <span className={styles.bulletIcon}>🍃</span>
                          <strong className={styles.specLabel}>{spec.label}</strong>
                        </div>
                        <div className={styles.specTagsWrapper}>
                          {spec.value.split(',').map((val, vIdx) => {
                            const trimmedVal = val.trim();
                            const stateVal = `${idx}_${trimmedVal}`;
                            const isActive = selectedGrade[2] === stateVal;
                            return (
                              <span
                                key={vIdx}
                                className={`${styles.specTag} ${isActive ? styles.activeSpecTag : ""}`}
                                onClick={() => {
                                  setSelectedGrade(prev => ({
                                    ...prev,
                                    2: isActive ? null : stateVal
                                  }));
                                }}
                              >
                                {trimmedVal}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Right Column: Image Preview */}
                <div className={styles.productMediaCol}>
                  <div className={styles.imageContainer}>
                    {getDynamicProductImage(2, selectedGrade[2]) && (
                      <Image
                        key={getDynamicProductImage(2, selectedGrade[2])}
                        src={getDynamicProductImage(2, selectedGrade[2])}
                        alt="Excelsa beans"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={styles.mediaImage}
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: TIÊU CHUẨN XUẤT KHẨU & CAM KẾT CHẤT LƯỢNG ================= */}
      <section className={styles.commitmentSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>
              {parsedData.stdSubtitle}
            </span>
            <h2 className={styles.sectionTitle}>
              <Leaf className={styles.titleIcon} size={28} style={{ marginRight: '8px', verticalAlign: 'middle', display: 'inline-block' }} />
              {parsedData.stdTitle}
            </h2>
          </div>

          <div className={styles.commitmentSplitGrid}>
            {/* LEFT: Kiểm soát chất lượng */}
            <div className={styles.commitmentCol}>
              <h3 className={styles.commitmentColTitle}>{parsedData.qcTitle}</h3>
              <p className={styles.commitmentColDesc}>
                {parsedData.qcDesc}
              </p>
              <ul ref={qcListRef} className={styles.commitmentList}>
                {parsedData.qcBullets.map((bullet, idx) => (
                  <li key={idx} className={styles.commitmentItem}>
                    <span className={styles.commitmentBulletIcon}>✓</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

            </div>

            {/* VERTICAL DIVIDER */}
            <div className={styles.commitmentDivider} />

            {/* RIGHT: Chứng nhận chất lượng */}
            <div className={styles.commitmentCol}>
              <h3 className={styles.commitmentColTitle}>{parsedData.certTitle}</h3>
              <p className={styles.commitmentColDesc}>
                {parsedData.certDesc}
              </p>
              <div ref={certsGridRef} className={styles.certsGrid}>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/fairtrade.jpg?v=2" alt="Fairtrade" fill sizes="80px" className={styles.certGridImg} />
                </div>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/rainforest.jpg?v=2" alt="Rainforest Alliance" fill sizes="80px" className={styles.certGridImg} />
                </div>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/logo4c.png?v=2" alt="4C Certification" fill sizes="80px" className={styles.certGridImg} />
                </div>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/haccp.jpg?v=2" alt="HACCP" fill sizes="80px" className={styles.certGridImg} />
                </div>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/fda.jpg?v=2" alt="FDA" fill sizes="80px" className={styles.certGridImg} />
                </div>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/halal.jpg?v=2" alt="Halal" fill sizes="80px" className={styles.certGridImg} />
                </div>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/iso.png?v=2" alt="ISO" fill sizes="80px" className={styles.certGridImg} />
                </div>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/gacc.jpg?v=2" alt="GACC" fill sizes="80px" className={styles.certGridImg} />
                </div>
                <div className={styles.certGridItem}>
                  <Image src="/images/certs/utz.png?v=2" alt="UTZ" fill sizes="80px" className={styles.certGridImg} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ================= SECTION 6: VỀ QUY CÁCH ĐÓNG GÓI ================= */}
      <section className={styles.packagingSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>
              {parsedData.pkgSubtitle}
            </span>
            <h2 className={styles.sectionTitle}>
              <Leaf className={styles.titleIcon} size={28} style={{ marginRight: '8px', verticalAlign: 'middle', display: 'inline-block' }} />
              {parsedData.pkgTitle}
            </h2>
            <p className={styles.sectionDesc}>
              {parsedData.pkgDesc}
            </p>
          </div>

          <div className={styles.packagingGrid}>
            {parsedData.packages.map((pkg, idx) => {
              const BadgeIcon = idx === 0 || idx === 1 ? SackIcon : idx === 2 ? () => <ShoppingBag size={18} color="#ffffff" /> : () => <Tag size={18} color="#ffffff" />;
              return (
                <div
                  key={idx}
                  onClick={() => setActivePackImage(pkg.img)}
                  role="button"
                  tabIndex={0}
                  className={styles.packagingCard}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setActivePackImage(pkg.img); }}
                >
                  <div className={styles.packCardImgWrapper}>
                    {pkg.img && (
                      <Image
                        src={pkg.img}
                        alt={pkg.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className={styles.packCardImg}
                      />
                    )}
                    <div className={styles.packCardIconBadge}>
                      <BadgeIcon />
                    </div>
                  </div>
                  <h4 className={styles.packCardTitle}>
                    {pkg.title}
                  </h4>
                  <p className={styles.packCardText}>
                    {pkg.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: VỀ THANH TOÁN & GIAO HÀNG ================= */}
      <section className={styles.paymentSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>
              {parsedData.tradeSubtitle}
            </span>
            <h2 className={styles.sectionTitle}>
              <Leaf className={styles.titleIcon} size={28} style={{ marginRight: '8px', verticalAlign: 'middle', display: 'inline-block' }} />
              {parsedData.tradeTitle}
            </h2>
          </div>

          <div className={styles.tradeContainer}>
            {/* Top Row: Payment & Production */}
            <div className={styles.tradeTopRow}>
              {/* Payment Terms Column */}
              <div className={styles.tradePaymentCol}>
                <h3 className={styles.tradeBlockTitle}>
                  {parsedData.paymentTitle}
                </h3>
                <div className={styles.tradePaymentMethods}>
                  <div className={styles.tradePaymentItem}>
                    <div className={styles.tradePaymentIconWrapper}>
                      <CreditCard size={18} strokeWidth={1.5} />
                    </div>
                    <div className={styles.tradePaymentText}>
                      <span className={styles.paymentMethodTitle}>{parsedData.ttTitle}</span>
                      <span className={styles.paymentMethodDesc}>{parsedData.ttDesc}</span>
                    </div>
                  </div>
                  <div className={styles.tradePaymentItem}>
                    <div className={styles.tradePaymentIconWrapper}>
                      <Clock size={18} strokeWidth={1.5} />
                    </div>
                    <div className={styles.tradePaymentText}>
                      <span className={styles.paymentMethodTitle}>{parsedData.lcTitle}</span>
                      <span className={styles.paymentMethodDesc}>{parsedData.lcDesc}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vertical border line */}
              <div className={styles.tradeVerticalDivider} />

              {/* Production Lead Time Column */}
              <div className={styles.tradeProductionCol}>
                <h3 className={styles.tradeBlockTitle}>
                  {parsedData.prodTimeTitle}
                </h3>
                <div className={styles.tradeProductionValue}>
                  <div className={styles.tradeProductionIconWrapper}>
                    <Calendar size={20} strokeWidth={1.5} />
                  </div>
                  <div className={styles.tradeProductionTimeText}>
                    <span className={styles.tradeProductionDays}>{parsedData.prodTimeVal.replace(/[^\d\s\-\–]/g, "")}</span>
                    <span className={styles.tradeProductionLabel}> {parsedData.prodTimeVal.replace(/[\d\s\-\–]/g, "")}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Horizontal line divider */}
            <div className={styles.tradeHorizontalDivider} />

            {/* Bottom Row: Estimated Delivery Time */}
            <div className={styles.tradeBottomRow}>
              <h3 className={styles.tradeBlockTitle}>
                {parsedData.deliveryTimesTitle}
              </h3>
              <div className={styles.tradeDeliveryGrid}>
                {parsedData.deliveryTimes.map((item, idx) => {
                  const Icon = [Globe, Truck, Ship, Plane][idx] || Globe;
                  return (
                    <React.Fragment key={idx}>
                      {idx > 0 && <div className={styles.tradeDeliveryDivider} />}
                      <div className={styles.tradeDeliveryColItem}>
                        <div className={styles.tradeDeliveryIconWrapper}>
                          <Icon size={18} strokeWidth={1.5} />
                        </div>
                        <span className={styles.tradeDeliveryRegion}>{item.region}</span>
                        <span className={styles.tradeDeliveryDays}>{item.days}</span>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 8: GIÁ CÀ PHÊ TRỰC TUYẾN HÔM NAY ================= */}
      <section className={styles.priceSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>
              {parsedData.marketSubtitle}
            </span>
            <h2 className={styles.sectionTitle}>
              <TrendingUp className={styles.titleIcon} size={28} style={{ marginRight: '8px', verticalAlign: 'middle', display: 'inline-block' }} />
              {parsedData.marketTitle}
            </h2>
            <p className={styles.sectionDesc}>
              {parsedData.marketDesc}
            </p>
          </div>

          <div className={styles.priceGrid}>
            {/* London Robusta */}
            <div className={styles.priceCard}>
              <div className={`${styles.priceCardHeader} ${styles.priceCardHeaderRobusta}`}>
                <h3 className={styles.priceHeaderTitleCentered}>
                  {locale === "vi"
                    ? "ROBUSTA - SÀN LONDON (ICE FUTURES EU)"
                    : "ROBUSTA - LONDON EXCHANGE (ICE FUTURES EU)"}
                </h3>
              </div>

              <div className={styles.priceCardBody} style={{ padding: '0' }}>
                <TradingViewWidget symbol="CMCMARKETS:ROBCOFFEE" locale={locale} chartHeight={260} />
              </div>
            </div>

            {/* New York Arabica */}
            <div className={styles.priceCard}>
              <div className={`${styles.priceCardHeader} ${styles.priceCardHeaderArabica}`}>
                <h3 className={styles.priceHeaderTitleCentered}>
                  {locale === "vi"
                    ? "ARABICA - SÀN NEW YORK (ICE FUTURES US)"
                    : "ARABICA - NEW YORK EXCHANGE (ICE FUTURES US)"}
                </h3>
              </div>

              <div className={styles.priceCardBody} style={{ padding: '0' }}>
                <TradingViewWidget symbol="CMCMARKETS:USCOFFEE" locale={locale} chartHeight={260} />
              </div>
            </div>
          </div>

          <div className={styles.priceSource}>
            {locale === "vi" ? "Nguồn: tradingview.com" : "Source: Barchart.com"}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePackImage && (
        <div
          className={styles.lightboxOverlay}
          onClick={() => setActivePackImage(null)}
        >
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.lightboxCloseBtn}
              onClick={() => setActivePackImage(null)}
              aria-label="Close lightbox"
            >
              &times;
            </button>
            <div className={styles.lightboxImageWrapper}>
              <Image
                src={activePackImage}
                alt="Packaging specification full view"
                fill
                sizes="90vw"
                className={styles.lightboxImage}
                unoptimized
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
