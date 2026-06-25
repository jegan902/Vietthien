"use client";

import styles from "./footer.module.css";
import Contact from "./contact";
import { useFetchAppInfo } from "@/apis/queryFunctions/appInfo";
import {
  useFetchEcompage,
  useFetchEcompages,
} from "@/apis/queryFunctions/ecompagesFunctions";
import { useResponsive } from "@/hooks/useResponsive";
import Link from "next/link";
import { dictionaries, Locale } from "@/utils/i18n";
import React from "react";
import { useParams, usePathname } from "next/navigation";

export default function Footer({ forceStatic = false }: { forceStatic?: boolean }) {
  const pathname = usePathname();
  const params = useParams();
  const locale = (params?.locale as Locale) || "vi";

  const { isMobile, isTablet, isDesktop } = useResponsive();
  const { data: appInfo } = useFetchAppInfo();

  const { data: cskh } = useFetchEcompages({
    sort: { sst: 1 },
    limit: 5,
    fields: "title,slug",
    condition: {
      ngon_ngu: locale,
      loai_tin_tuc: "Chính sách khách hàng Việt Thiên",
      shared: true,
    },
  });

  const { data: lienHe } = useFetchEcompage("trang-lien-he-viet-thien", locale);

  // Hide the layout footer on homepage to avoid duplication with the full-page section
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/` || pathname === "/" || pathname === "";
  if (isHome && !forceStatic) return null;

  const isFullPageStyle = isHome && isDesktop;
  const rootClass = `${styles.footer_root} ${isFullPageStyle ? styles.footer_fullpage : styles.footer_static}`;
  const dict = dictionaries[locale]?.footer || dictionaries.vi.footer;

  return (
    <footer className={rootClass}>
      <div
        className="container mx-auto"
        style={{
          display: isMobile ? "block" : "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1.7fr 1.3fr",
          gap: isMobile ? "0" : "5rem",
          padding: isMobile ? "20px 6vw" : "40px 40px 40px 120px",
          maxWidth: "1200px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* LEFT COLUMN */}
        <div style={{ padding: "4px", zIndex: 2 }}>
          {/* ROW 1: Logo & Company Info */}
          <div
            style={{
              borderBottom: isMobile ? "1px solid rgba(255, 255, 255, 0.3)" : "none",
              marginBottom: isMobile ? "20px" : "30px",
              paddingBottom: isMobile ? "20px" : "0",
            }}
          >
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: "40px" }}>
              <div style={{ flex: isMobile ? "1" : "0 0 30%" }}>
                <img src="/logos/logo_white.png" alt="Logo" className={styles.footer_logo} />
              </div>
              <div style={{ flex: isMobile ? "1" : "0 0 70%", paddingLeft: isMobile ? 0 : "60px" }}>
                <div className={styles.footer_company_name}>
                  {locale === "vi" ? appInfo?.name : appInfo?.name_en}
                </div>
                <div style={{ marginTop: "15px" }}>
                  <div style={{ display: "flex", gap: "10px", marginTop: "10px", alignItems: "flex-start" }}>
                    <img src="/icons/icon_home.svg" width={18} alt="Address" />
                    <div className={styles.footer_text}>{locale === "vi" ? appInfo?.address : appInfo?.address_en}</div>
                  </div>
                  <div style={{ display: "flex", gap: "10px", marginTop: "10px", alignItems: "flex-start" }}>
                    <img src="/icons/icon_email.svg" width={18} alt="Email" />
                    <div className={styles.footer_text}>{appInfo?.email}</div>
                  </div>
                  <div style={{ display: "flex", gap: "10px", marginTop: "10px", alignItems: "flex-start" }}>
                    <img src="/icons/icon_phone.svg" width={18} alt="Phone" />
                    <div className={styles.footer_text}>{appInfo?.phone}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 2: Policies & Factories */}
          <div
            style={{
              borderBottom: isMobile ? "1px solid rgba(255, 255, 255, 0.3)" : "none",
              marginBottom: isMobile ? "20px" : "0",
              paddingBottom: isMobile ? "20px" : "0",
              borderTop: !isMobile ? "1px solid rgba(255, 255, 255, 0.2)" : "none",
              paddingTop: !isMobile ? "30px" : "0",
            }}
          >
            <div style={{ display: isMobile ? "block" : "grid", gridTemplateColumns: "1fr 1.5fr", gap: "1.5rem" }}>
              <div style={{ marginBottom: isMobile ? "20px" : "0" }}>
                <div className={styles.footer_title}>{dict.customerPolicy}</div>
                <div>
                  {Array.isArray(cskh) &&
                    cskh.map((item: any, k: number) => (
                      <Link scroll={false} href={`/${locale}/chinh-sach/${item?.slug}`} key={k}>
                        <div className={styles.footer_link}>{item?.title}</div>
                      </Link>
                    ))}
                </div>
              </div>
              <div>
                <div className={styles.footer_title}>{dict.factory}</div>
                {lienHe?.add_on_data?.map((item: any) => (
                  <div className={styles.footer_text} key={item.title}>
                    {`${item?.title}: ${item?.summary}`}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ROW 3: Copyright (Desktop) */}
          {!isMobile && (
            <div style={{ display: "flex", gap: "20px", alignItems: "center", marginTop: "30px" }}>
              <Link href="http://online.gov.vn/Home/WebDetails/104069">
                <img
                  src="http://online.gov.vn/Content/EndUser/LogoCCDVSaleNoti/logoSaleNoti.png"
                  width={110}
                  alt="Bộ Công Thương"
                  style={{ marginTop: 5 }}
                />
              </Link>
              <div style={{ textAlign: "left" }}>
                <div className={styles.footer_bottom_text}>{dict.info1}</div>
                <div className={styles.footer_bottom_text}>{dict.info2}</div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Social & Contact Form */}
        <div style={{ flex: isMobile ? "0 0 100%" : "1", padding: "4px", zIndex: 2 }}>
          <div className={styles.footer_title}>{dict.contactWith}</div>
          <div style={{ display: "flex", gap: "15px", marginTop: "15px", justifyContent: "flex-start" }}>
            <SocialIcon href={appInfo?.options.facebook} icon="/icons/fb_icon_white.svg" label="Facebook" />
            <SocialIcon href={appInfo?.options.youtube} icon="/icons/youtube_icon_white.svg" label="YouTube" />
            <SocialIcon href={appInfo?.options.tiktok} icon="/icons/tiktok_icon_white.svg" label="TikTok" />
            <SocialIcon href={appInfo?.options.zalo} icon="/icons/zalo_icon.svg" label="Zalo" />
          </div>

          <div className={styles.footer_title} style={{ marginTop: "30px" }}>
            {dict.followUs}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <Contact fontSize={isTablet ? "14px" : isMobile ? "12px" : "15px"} />
          </div>

          {/* ROW 3: Copyright (Mobile) */}
          {isMobile && (
            <div
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "center",
                marginTop: "30px",
                borderTop: "1px solid rgba(255, 255, 255, 0.3)",
                paddingTop: "20px",
              }}
            >
              <Link href="http://online.gov.vn/Home/WebDetails/104069">
                <img
                  src="http://online.gov.vn/Content/EndUser/LogoCCDVSaleNoti/logoSaleNoti.png"
                  width={110}
                  alt="Bộ Công Thương"
                />
              </Link>
              <div style={{ textAlign: "left" }}>
                <div className={styles.footer_bottom_text}>{dict.info1}</div>
                <div className={styles.footer_bottom_text}>{dict.info2}</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <DecoImages isMobile={isMobile} isHome={isHome} />

    </footer>
  );
}

function DecoImages({ isMobile, isHome }: any) {

  const decoImages = [
    {
      src: "/images/cafe_deco.png",
      style: { bottom: isMobile ? 10 : (isHome ? 60 : 0), left: isMobile ? "-2vw" : 0 },


      size: {
        mobile: { w: 100, h: 100 },
        desktop: { w: 200, h: 200 },
      },
    },
    {
      src: "/images/cafe_deco_2.png",
      style: { bottom: isMobile ? 0 : (isHome ? 40 : 0), right: 0 },


      size: {
        mobile: { w: 150, h: 150 },
        desktop: { w: 250, h: 250 },
      },
    },
    {
      src: "/images/cafe_deco_3.png",
      style: { bottom: isMobile ? 5 : (isHome ? 50 : 0), left: isMobile ? "15vw" : "20%" },

      size: {
        mobile: { w: 120, h: 40 },
        desktop: { w: 400, h: 130 },
      },
    },
    {
      src: "/images/tea_deco_3.png",
      style: { bottom: isMobile ? 0 : (isHome ? 30 : 0), right: isMobile ? "15vw" : "15%" },
      size: {
        mobile: { w: 100, h: 100 },
        desktop: { w: 220, h: 220 },
      },
    },
    {
      src: "/images/tea_deco_4.png",
      style: { top: 50, right: 0 },
      size: {
        mobile: { w: 100, h: 100 },
        desktop: { w: 180, h: 180 },
      },
    },

  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {decoImages.map((img, i) => {
        const size = isMobile ? img.size.mobile : img.size.desktop;

        return (
          <img
            key={i}
            src={img.src}
            style={{
              position: "absolute",
              width: size.w,
              height: size.h,
              ...img.style,
            }}
          />
        );
      })}
    </div>
  );
}

function SocialIcon({ href, icon, label }: { href: string; icon: string; label: string }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <img src={icon} width={32} alt={label} />
    </a>
  );
}
