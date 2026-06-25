"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import useWindowSize from "@/hooks/useWindowSize";
import ActionButton from "@/components/Common/ActionButton";
import TitleCus from "@/components/Common/TitleCus";
import styles from "./productSpotlightSection.module.css";

const AUTO_TIME = 7000;

export default function ProductSpotlightSection({
  data,
  locale,
}: {
  data: any;
  locale: string;
}) {
  const products = (data?.add_on_data_3 || []).map((item: any) => ({
    id: item.id || item.stt,
    title: item.title,
    description: item.content?.replace(/<[^>]*>/g, ""),
    link: item.summary,
    color: item.content_3 || "#008748",
    mainImage1: item.picture,
    mainImage2: item.picture_2,
    vec: item.picture_3,
  }));

  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const { isDesktop, isTablet, isMobile } = useWindowSize();

  useEffect(() => {
    if (!products.length) return;

    const startAutoplay = () => {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % products.length);
      }, AUTO_TIME);
    };

    startAutoplay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [products]);

  const resetAutoplay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, AUTO_TIME);
  };

  const handleSelect = (index: number) => {
    setCurrent(index);
    resetAutoplay();
  };

  if (products.length === 0) return null;

  const product = products[current];
  const isEven = current % 2 === 1;

  return (
    <section
      className={styles.section}
      style={{
        minHeight: isDesktop ? "100vh" : "auto",
        paddingTop: isDesktop
          ? "clamp(120px, 15vh, 200px)"
          : isTablet
            ? "clamp(110px, 14vh, 150px)"
            : "10px",
      }}
    >
      {isMobile ? (
        <MobileLayout product={product} />
      ) : (
        <DesktopTabletLayout
          product={product}
          isEven={isEven}
          isDesktop={isDesktop}
          isTablet={isTablet}
        />
      )}

      {/* Navigation buttons */}
      <div
        className={styles.navContainer}
        style={{
          position: isDesktop ? "absolute" : "relative",
          bottom: isDesktop ? "8vh" : undefined,
          marginTop: isDesktop ? undefined : "40px",
          left: isDesktop ? "50%" : undefined,
          transform: isDesktop ? "translateX(-50%)" : undefined,
          zIndex: 30,
        }}
      >
        {products.map((p: any, index: any) => {
          const isActive = index === current;
          const isButtonHovered = hovered === index;

          return (
            <motion.button
              key={p.id}
              onClick={() => handleSelect(index)}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              whileTap={{ scale: 0.94 }}
              className={styles.navButton}
              style={{
                fontSize: isDesktop
                  ? "clamp(14px, 1vw, 18px)"
                  : isTablet
                    ? "clamp(8px, 1.6vw, 12px)"
                    : "clamp(10px, 3.6vw, 12px)",
                backgroundColor:
                  isButtonHovered || isActive ? p.color : "#003E2D",
                boxShadow:
                  isButtonHovered || isActive
                    ? `0 8px 20px ${p.color}50`
                    : "0 3px 10px rgba(0,0,0,0.25)",
                transform:
                  isButtonHovered || isActive
                    ? "translateY(-2px)"
                    : "translateY(0)",
                opacity: isActive ? 1 : 0.9,
              }}
            >
              {p.title}
            </motion.button>
          );
        })}
      </div>
      {/* Hidden preloading images */}
      <div style={{ display: "none" }}>
        {products.map((p: any) => (
          <div key={`preload-${p.id}`}>
            <Image
              src={appendImageUrlFromAPI({ src: p.mainImage1 })}
              alt="preload"
              width={10}
              height={10}
            />
            <Image
              src={appendImageUrlFromAPI({ src: p.mainImage2 })}
              alt="preload"
              width={10}
              height={10}
            />
            {p.vec && (
              <Image
                src={appendImageUrlFromAPI({ src: p.vec })}
                alt="preload"
                width={10}
                height={10}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function MobileLayout({ product }: { product: any }) {
  return (
    <div className={styles.mobileLayout} style={{ position: "relative", zIndex: 10 }}>
      <h2
        style={{
          color: product.color,
          fontSize: "28px",
          margin: "0 0 10px 0",
          fontWeight: 700,
          lineHeight: 1.2
        }}
      >
        {product.title}
      </h2>

      <div
        className={styles.description}
        style={{
          fontSize: "15px",
          color: "#333",
          marginBottom: "15px"
        }}
      >
        {product.description}
      </div>

      <div style={{ marginBottom: "20px" }}>
        <ActionButton
          label="Khám phá ngay"
          color={product.color}
          hoverColor="#FFCD00"
          link={product.link}
          style={{
            padding: "10px 26px 10px 32px",
            fontWeight: 600,
            fontSize: "15px",
          }}
        />
      </div>

      <div
        className="relative mx-auto"
        style={{
          width: "100%",
          height: "24vh",
          marginTop: "40px",
          zIndex: 5,
        }}
      >
        <div
          style={{
            position: "absolute",
            height: "200%",
            width: "65%",
            left: "17.5%",
            top: "-20%",
          }}
        >
          <Image
            src={appendImageUrlFromAPI({ src: product.mainImage1 })}
            alt={product.title}
            fill
            style={{ objectFit: "contain" }}
            priority
            sizes="100vw"
          />
        </div>
      </div>

      {product.vec && (
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 350,
            height: 200, // Approximate
            opacity: 0.8,
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          <Image
            src={appendImageUrlFromAPI({ src: product.vec })}
            alt="decoration"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
      )}
    </div>
  );
}

function DesktopTabletLayout({ product, isEven, isDesktop, isTablet }: { product: any; isEven: boolean; isDesktop: boolean; isTablet: boolean }) {
  const circleVariants: Variants = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: (custom: any) => {
      const { i, isDesktop, isTablet } = custom;
      const angles = [40, 110, 200];
      const angle = (angles[i] || 0) * (Math.PI / 180);
      const vw = typeof window !== "undefined" ? window.innerWidth : 1920;

      const base = isDesktop
        ? Math.min(Math.max(vw * 0.25, 250), 450)
        : isTablet
          ? Math.min(Math.max(vw * 0.22, 180), 300)
          : Math.min(Math.max(vw * 0.25, 120), 200);

      return {
        opacity: 1,
        scale: 1,
        x: [0, Math.cos(angle) * base],
        y: [0, -Math.sin(angle) * base],
        transition: {
          delay: i * 0.12,
          duration: 1.2,
          type: "spring",
          stiffness: 110,
          damping: 14,
        },
      };
    },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={product.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className={styles.container}
      >
        <div
          className={styles.grid}
          style={{
            flexDirection: isEven ? "row-reverse" : "row",
          }}
        >
          {/* Hình phụ */}
          <div className={styles.col3}>
            <div
              style={{
                display: "flex",
                justifyContent: isEven ? "flex-end" : "flex-start",
                overflow: "hidden",
              }}
            >
              <motion.div
                initial={{ x: isEven ? 250 : -250, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                style={{
                  position: "relative",
                  width: "140%",
                  height: "50vh",
                  transform: isEven ? "translateX(25%)" : "translateX(-25%)",
                }}
              >
                <Image
                  src={appendImageUrlFromAPI({ src: product.mainImage2 })}
                  alt={product.title}
                  fill
                  style={{ objectFit: "contain", maxWidth: "none" }}
                  priority
                  sizes="(max-width: 1200px) 50vw, 33vw"
                />
              </motion.div>
            </div>
          </div>

          {/* Nội dung */}
          <div className={styles.col3} style={{ padding: "0 40px" }}>
            <div>
              <TitleCus
                color={product.color}
                size={
                  isDesktop
                    ? "clamp(28px, 2.2vw, 38px)"
                    : isTablet
                      ? "clamp(20px, 2.6vw, 26px)"
                      : "clamp(16px, 4vw, 22px)"
                }
                align="left"
                margin="0"
              >
                {product.title}
              </TitleCus>

              <div
                className={styles.description}
                style={{
                  marginTop: "16px",
                  fontSize: isDesktop
                    ? "clamp(14px, 1vw, 18px)"
                    : isTablet
                      ? "clamp(12px, 1.6vw, 14px)"
                      : "clamp(10px, 3.6vw, 12px)",
                }}
              >
                {product.description}
              </div>

              <div style={{ marginTop: "10px" }}>
                <ActionButton
                  label="Khám phá ngay"
                  color={product.color}
                  hoverColor="#FFCD00"
                  link={product.link}
                  style={{
                    padding: isDesktop
                      ? "10px 26px 10px 32px"
                      : isTablet
                        ? "5px 26px 5px 32px"
                        : "5px 12px",
                    fontWeight: isDesktop ? 600 : isTablet ? 500 : 400,
                    fontSize: isDesktop ? "15px" : isTablet ? "13px" : "12px",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Hình chính + Deco */}
          <div className={styles.col6} style={{ position: "relative" }}>
            <div
              className={styles.mainImageWrapper}
              style={{
                justifyContent: isEven ? "flex-start" : "flex-end",
              }}
            >
              <motion.div
                className={styles.mainImage}
                style={{
                  position: "relative",
                  width: "100%",
                  height: "clamp(180px, 25vw, 44vh)",
                  marginRight: isEven ? "0" : "auto",
                  marginLeft: isEven ? "auto" : "0",
                }}
                initial={{ opacity: 0.6, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9 }}
              >
                <div
                  style={{
                    position: "absolute",
                    height: "80%",
                    width: "60%",
                    left: isEven ? "auto" : "10%",
                    right: isEven ? "10%" : "auto",
                    top: "5%",
                  }}
                >
                  <Image
                    src={appendImageUrlFromAPI({ src: product.mainImage1 })}
                    alt={product.title}
                    fill
                    style={{
                      objectFit: "contain",
                    }}
                    priority
                    sizes="(max-width: 1200px) 70vw, 50vw"
                  />
                </div>
              </motion.div>

              {/* Circle Deco */}
              {[0, 1, 2].map((i) => {
                const size = getCircleSize(i, isDesktop, isTablet);
                return (
                  <motion.div
                    key={i}
                    custom={{ i, isDesktop, isTablet }}
                    variants={circleVariants}
                    initial="hidden"
                    animate="visible"
                    className={styles.circleDeco}
                    style={{
                      left: isEven ? "55%" : "35%",
                      width: size,
                      height: size,
                      background:
                        i === 0 ? `${product.color}cc` : `${product.color}aa`,
                      marginRight: isEven ? (isDesktop ? 60 : 20) : "auto",
                      marginLeft: isEven ? "auto" : isDesktop ? 60 : 20,
                    }}
                  />
                );
              })}

              {/* Vector */}
              {product.vec && (
                <div
                  className={styles.vectorDeco}
                  style={{
                    top: "80%",
                    left: isEven ? "55%" : "35%",
                    marginRight: isEven ? (isDesktop ? 60 : 20) : "auto",
                    marginLeft: isEven ? "auto" : isDesktop ? 60 : 20,
                    width: getDecorVecSize(isDesktop, isTablet),
                    height: "40vh",
                    opacity: 0.9,
                    zIndex: 2,
                    transform: "translate(-50%, 0)",
                  }}
                >
                  <Image
                    src={appendImageUrlFromAPI({ src: product.vec })}
                    alt="decoration vector"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

const getCircleSize = (i: number, isDesktop: boolean, isTablet: boolean) => {
  if (isDesktop) {
    return `clamp(${80 - i * 15}px, ${15 - i * 3}vw, ${200 - i * 40}px)`;
  }
  if (isTablet) {
    return `clamp(${50 - i * 10}px, ${16 - i * 4}vw, ${120 - i * 25}px)`;
  }
  return `clamp(${40 - i * 8}px, ${18 - i * 4}vw, ${80 - i * 15}px)`;
};

const getDecorVecSize = (isDesktop: boolean, isTablet: boolean) => {
  if (isDesktop) {
    return "clamp(400px, 35vw, 650px)";
  }
  if (isTablet) {
    return "clamp(260px, 35vw, 450px)";
  }
  return "clamp(180px, 45vw, 280px)";
};
