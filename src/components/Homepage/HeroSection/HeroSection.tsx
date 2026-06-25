"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, PanInfo } from "framer-motion";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import { asyncGetList } from "@/setup/flexbiz-api-provider/coreFunction";
import bannersKeys from "@/apis/queryKeys/bannersKeys";
import styles from "./heroSection.module.css";

/* ================= FETCH LOGIC ================= */
const fetchBanners = async (options = {}) => asyncGetList<any[]>({
  collection_name: "ecombanners",
  options,
});

const useFetchBanners = (options: any = {}, initialData?: any[]) => {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] || "vi";

  const mergeOptions = useMemo(() => ({
    ...options,
    condition: { ...(options?.condition || {}), ngon_ngu: locale }
  }), [options, locale]);

  return useQuery({
    queryKey: bannersKeys.list(JSON.stringify(mergeOptions)),
    queryFn: () => fetchBanners(mergeOptions),
    enabled: !!mergeOptions?.condition?.vi_tri,
    staleTime: 1000 * 60 * 5, // 5 minutes
    initialData,
  });
};

/* ================= MAIN COMPONENT ================= */
export default function HeroSection({ initialBanners }: { initialBanners?: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [vWidth, setVWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(1); // Bắt đầu từ 1 vì index 0 là slide ảo
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const bannerOptions = useMemo(() => ({
    sort: { stt: 1 },
    condition: { status: true, shared: true, vi_tri: "home-top-sliders-vt" },
  }), []);

  const { data: sliders, isLoading } = useFetchBanners(bannerOptions, initialBanners);


  // // 1. Tạo mảng hiển thị có gối đầu (Infinite Buffer)
  // const displayImages = useMemo(() => {
  //   if (!sliders) return [];
  //   const raw = sliders.flatMap(item => {
  //     const imgs = [1, 2, 3].map(n => item[`slide_hinh_anh_${n}`]).filter(Boolean);
  //     return imgs.length ? imgs : (item.hinh_anh ? [item.hinh_anh] : []);
  //   }).map(src => appendImageUrlFromAPI({ src, size: "2k" }));

  //   if (raw.length === 0) return [];
  //   if (raw.length === 1) return raw;

  //   // Kỹ thuật gối đầu: [Ảnh cuối, Ảnh 1, Ảnh 2, Ảnh 3, Ảnh 1]
  //   return [raw[raw.length - 1], ...raw, raw[0]];
  // }, [sliders]);
  // 1. Tạo mảng hiển thị có gối đầu (Infinite Buffer) - Đã sửa để lấy ảnh linh hoạt
  const displayImages = useMemo(() => {
    if (!sliders) return [];

    const raw = sliders.flatMap(item => {
      // Tìm tất cả các key có chứa chữ "hinh_anh" và có giá trị (không rỗng)
      const dynamicImages = Object.keys(item)
        .filter(key => key.includes("hinh_anh") && item[key])
        .map(key => item[key]);

      // Trả về mảng ảnh tìm được, nếu không tìm thấy cái nào thì trả về mảng rỗng
      return dynamicImages;
    }).map(src => appendImageUrlFromAPI({ src, size: "xl" }));

    if (raw.length === 0) return [];
    if (raw.length === 1) return raw;

    // Kỹ thuật gối đầu để chạy vô tận mượt mà
    return [raw[raw.length - 1], ...raw, raw[0]];
  }, [sliders]);
  const totalDisplay = displayImages.length;
  const actualLength = totalDisplay - 2;

  // 2. Cập nhật chiều rộng container
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setVWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [displayImages.length]); // Cập nhật lại khi có ảnh mới

  // 3. Logic xử lý vòng lặp vô tận (Jump back/forward)
  const handleAnimationComplete = () => {
    setIsAnimating(false);
    if (currentIndex === 0) {
      // Nếu đang ở bản sao của ảnh cuối (vị trí 0), nhảy về ảnh cuối thật
      setIsTransitioning(false);
      setCurrentIndex(actualLength);
    } else if (currentIndex === totalDisplay - 1) {
      // Nếu đang ở bản sao của ảnh đầu (vị trí cuối), nhảy về ảnh đầu thật (vị trí 1)
      setIsTransitioning(false);
      setCurrentIndex(1);
    }
  };

  // Bật lại hiệu ứng mượt sau khi đã nhảy vị trí ngầm
  useEffect(() => {
    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitioning]);

  const handleNext = useCallback(() => {
    if (isAnimating || !isTransitioning || currentIndex >= totalDisplay - 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => prev + 1);
  }, [isAnimating, isTransitioning, currentIndex, totalDisplay]);

  const handlePrev = useCallback(() => {
    if (isAnimating || !isTransitioning || currentIndex <= 0) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => prev - 1);
  }, [isAnimating, isTransitioning, currentIndex]);

  /** --- AUTO PLAY LOGIC --- **/
  useEffect(() => {
    if (actualLength <= 1) return;

    const interval = setInterval(() => {
      handleNext();
    }, 5000); // Chuyển slide mỗi 5 giây

    return () => clearInterval(interval);
  }, [handleNext, actualLength]);

  const onDragEnd = (e: any, info: PanInfo) => {
    const swipe = info.offset.x;
    const threshold = 50;
    if (swipe < -threshold) handleNext();
    else if (swipe > threshold) handlePrev();
  };

  if (isLoading || totalDisplay === 0) return null;

  return (
    <section
      className={styles.hero_wrapper}
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
      }}
    >
      <div style={{ width: "100%", height: "100%", position: "relative" }}>
        <motion.div
          drag="x"
          // Cho phép kéo tự do, logic currentIndex sẽ quản lý vị trí dừng
          dragConstraints={{ left: -(currentIndex * vWidth), right: -(currentIndex * vWidth) }}
          dragElastic={0.6}
          onDragEnd={onDragEnd}
          animate={{ x: -(currentIndex * vWidth) }}
          onAnimationStart={() => setIsAnimating(true)}
          onAnimationComplete={handleAnimationComplete}
          transition={
            isTransitioning
              ? { type: "spring", stiffness: 250, damping: 30, mass: 0.5 }
              : { duration: 0 } // Tắt transition khi nhảy vòng lặp
          }
          style={{
            display: "flex",
            width: `${totalDisplay * 100}%`,
            height: "100%",
            cursor: "grab",
          }}
          whileTap={{ cursor: "grabbing" }}
        >
          {displayImages.map((src, index) => (
            <div
              key={`${index}-${src}`}
              style={{
                width: vWidth || "100vw",
                flexShrink: 0,
                height: "100%",
                position: "relative",
              }}
            >
              <Image
                src={src}
                alt="Banner"
                fill
                priority={index === 1}
                className={styles.banner_image}
                style={{ objectFit: "cover" }}
                draggable={false}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Điều hướng */}
      {actualLength > 1 && (
        <>
          <div style={{
            position: "absolute", top: "50%", width: "100%",
            display: "flex", justifyContent: "space-between",
            transform: "translateY(-50%)", padding: "0 20px",
            pointerEvents: "none", zIndex: 10
          }}>
            <button
              className={styles.nav_btn}
              style={{ pointerEvents: "auto" }}
              onClick={handlePrev}
            >
              ❮
            </button>
            <button
              className={styles.nav_btn}
              style={{ pointerEvents: "auto" }}
              onClick={handleNext}
            >
              ❯
            </button>
          </div>

          {/* Indicators */}
          {/* Indicators */}
        </>
      )}
    </section>
  );
}