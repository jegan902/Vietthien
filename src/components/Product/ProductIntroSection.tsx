import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import sanitizeDOMData from "@/utils/sanitizeDOMData";
import styles from "./productIntroSection.module.css";

interface ProductIntroSectionProps {
  apiData: any[];
  mainTitle?: string;
  decoLeft?: string;
  decoRight?: string;
  mainDeco?: string;
}

export default function ProductIntroSection({
  apiData,
  mainTitle,
  decoLeft,
  decoRight,
  mainDeco
}: ProductIntroSectionProps) {
  const [productList, setProductList] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (apiData && Array.isArray(apiData)) {
      const parsed = apiData.map((item, index) => {
        // Clean up inline styles from CMS content to allow CSS override
        const cleanedContent = typeof item.content === 'string' 
          ? item.content.replace(/style="[^"]*"/g, "") 
          : item.content;

        return {
          id: item.line || index,
          title: item.title || "",
          description: sanitizeDOMData(cleanedContent),
        };
      });
      setProductList(parsed);
    }
  }, [apiData]);


  useEffect(() => {
    if (productList.length === 0) return;
    const startAutoplay = () => {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % productList.length);
      }, 8000);
    };
    startAutoplay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [productList]);

  const handleNext = () => {
    if (productList.length === 0) return;
    setCurrent((prev) => (prev + 1) % productList.length);
    resetAutoplay();
  };

  const handlePrev = () => {
    if (productList.length === 0) return;
    setCurrent((prev) => (prev - 1 + productList.length) % productList.length);
    resetAutoplay();
  };

  const resetAutoplay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % productList.length);
    }, 8000);
  };


  if (productList.length === 0) return null;
  const currentProduct = productList[current];

  return (
    <section className={styles.section}>
      {/* Decorations */}
      {decoLeft && (
        <div className={styles.decoLeft}>
          <Image src={appendImageUrlFromAPI({ src: decoLeft })} alt="Decoration" width={800} height={800} className={styles.decoImg} />
        </div>
      )}
      {decoRight && (
        <div className={styles.decoRight}>
          <Image src={appendImageUrlFromAPI({ src: decoRight })} alt="Decoration" width={800} height={800} className={styles.decoImg} />
        </div>
      )}
      {mainDeco && (
        <div className={styles.mainDeco}>
          <Image src={appendImageUrlFromAPI({ src: mainDeco })} alt="Products" width={1000} height={1000} className={styles.mainDecoImg} />
        </div>
      )}


      <div className={styles.container}>
        <div className={styles.headerNav}>
          <div className={styles.navButtons}>
            <button onClick={handlePrev} className={styles.navBtn}><ChevronLeft size={20} /></button>
            <button onClick={handleNext} className={styles.navBtn}><ChevronRight size={20} /></button>
          </div>
        </div>

        <div className={styles.content}>
          <h1 className={styles.mainTitle}>
            {mainTitle}
          </h1>


          <div className={styles.sliderContent} key={current}>

            <h2 className={styles.subTitle}>{currentProduct.title}</h2>
            <div className={styles.description}>
              {currentProduct.description}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

