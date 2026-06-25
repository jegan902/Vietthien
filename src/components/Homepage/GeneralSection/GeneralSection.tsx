"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./GeneralSection.module.css";
import ActionButton from "@/components/Buttons/ActionButton";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import { useAutoBannerSlider } from "@/hooks/useAutoSlider";

import { dictionaries, Locale } from "@/utils/i18n";

interface GeneralSectionProps {
  data?: any; // NHẬN DATA TỔNG
  line1?: string;
  line2?: string;
  line3?: string;
  overlayImage?: string;
  mainImages?: string[];
  images?: string[];
  locale?: string;
}

export default function GeneralSection({
  data,
  line1,
  line2,
  line3,
  overlayImage,
  mainImages,
  images,
  locale = "vi",
}: GeneralSectionProps) {
  const dict = dictionaries[locale as Locale] || dictionaries.vi;

  // TỰ MAPPING NẾU CÓ DATA TỪ CMS
  const cmsData = data?.add_on_data?.[0];
  const overlayData = data?.add_on_data?.[1];

  const finalLine1 = line1 || cmsData?.content_3 || dict.homeAbout?.fallbackLine1 || "Nông sản Việt Thiên";
  const finalLine2 = line2 || cmsData?.summary || dict.homeAbout?.fallbackLine2 || "Sản phẩm chất lượng";
  const finalLine3 = line3 || cmsData?.content_2 || dict.homeAbout?.fallbackLine3 || "Hương vị tự nhiên";

  const finalMainImages =
    mainImages ||
    [
      cmsData?.picture,
      cmsData?.picture_2,
      cmsData?.picture_3,
      cmsData?.picture_4,
      cmsData?.picture_5,
      cmsData?.picture_6,
    ].filter(Boolean);

  const finalImages =
    images ||
    [
      overlayData?.picture,
      overlayData?.picture_2,
      overlayData?.picture_3,
      overlayData?.picture_4,
      overlayData?.picture_5,
      overlayData?.picture_6,
    ].filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);

  // Fake embla API object for useAutoBannerSlider hook
  const emblaRef = useRef({
    canScrollNext: () => true,
    scrollNext: () =>
      setActiveIndex((prev) =>
        prev < finalMainImages.length - 1 ? prev + 1 : 0
      ),
    scrollTo: (i: number) => setActiveIndex(i),
  });

  const enabled = finalMainImages.length > 1;
  const { resetAutoplay } = useAutoBannerSlider(emblaRef, 8000, enabled);

  const onPrev = () => {
    setActiveIndex((prev) =>
      prev > 0 ? prev - 1 : finalMainImages.length - 1
    );
    resetAutoplay();
  };

  const onNext = () => {
    setActiveIndex((prev) =>
      prev < finalMainImages.length - 1 ? prev + 1 : 0
    );
    resetAutoplay();
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* TEXT BLOCK */}
        <motion.div
          className={styles.textBlock}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.headerGroup}>
            <h2 className={styles.line2}>{finalLine2}</h2>
            <h1 className={styles.line1}>{finalLine1}</h1>
            <h2 className={styles.line3}>{finalLine3}</h2>
          </div>

          <div className={styles.overlayImagesGroup}>
            {finalImages.map((img, i) => (
              <Image
                key={i}
                src={appendImageUrlFromAPI({ src: img, size: "xl" })}
                alt="overlay"
                width={100}
                height={100}
                className={styles.overlayImage}
              />
            ))}
          </div>

          <ActionButton
            className={styles.cta}
            link={`/${locale}/gioi-thieu`}
            label={dict.homeAbout?.aboutButton || "Giới thiệu về Việt thiên →"}
          />
        </motion.div>

        {/* IMAGE SLIDER BLOCK */}
        <motion.div
          className={styles.imageBlock}
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* CONTROL BUTTONS - GÓC PHẢI */}
          {enabled && (
            <div className={styles.sliderControls}>
              <button onClick={onPrev}>{"<"}</button>
              <button onClick={onNext}>{">"}</button>
            </div>
          )}

          <div className={styles.imageInner}>
            <div className={styles.imageWrapper}>
              <AnimatePresence mode="wait">
                {finalMainImages.length > 0 && (
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    style={{ position: "absolute", inset: 0 }}
                  >
                    <Image
                      src={appendImageUrlFromAPI({
                        src: finalMainImages[activeIndex],
                        size: "xl",
                      })}
                      alt="main"
                      fill
                      className={styles.mainImage}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}