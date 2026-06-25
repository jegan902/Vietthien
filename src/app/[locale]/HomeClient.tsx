"use client";
import HeroSection from "@/components/Homepage/HeroSection/HeroSection";
import GeneralSection from "@/components/Homepage/GeneralSection/GeneralSection";
import VideoSection from "@/components/Homepage/VideoSection/VideoSection";
import FullPageContainer from "@/components/FullPageCom/FullPageContainer";
import FullPageSection from "@/components/FullPageCom/FullPageSection";
import ProductSpotlightSection from "@/components/Homepage/ProductsSection/ProductSpotlightSection";
import PartnerSection from "@/components/Homepage/PartnerSection/PartnerSection";
import NewsSection from "@/components/Homepage/NewsSection/NewsSection";
import Footer from "@/components/Layouts/Footer";
import React from "react";

import { dictionaries, Locale } from "@/utils/i18n";

interface HomeProps {
  seo: any;
  data: any;
  banners?: any[];
  locale: string;
}

export default function HomeClient({ data, banners, seo, locale }: HomeProps) {
  const dict = dictionaries[locale as Locale] || dictionaries.vi;

  return (
    <main className="min-h-screen bg-white">

      <FullPageContainer>
        {/* HERO SECTION */}
        <FullPageSection id="hero" label={dict.homeSections?.hero || "Trang chủ"} index={0} transparent hideDotNav>
          <HeroSection initialBanners={banners} />
        </FullPageSection>

        {/* INTRODUCTION SECTION */}
        <FullPageSection id="intro" label={dict.homeSections?.intro || "Giới thiệu"} index={1}>
          <GeneralSection data={data} locale={locale} />
        </FullPageSection>

        {/* VIDEO SECTION */}
        <FullPageSection id="video" label={dict.homeSections?.video || "Video"} index={2}>
          {({ isActive }) => <VideoSection data={data} isActive={isActive} />}
        </FullPageSection>

        {/* PRODUCTS SECTION */}
        <FullPageSection id="products" label={dict.homeSections?.products || "Sản phẩm"} index={3}>
          <ProductSpotlightSection data={data} locale={locale} />
        </FullPageSection>

        {/* PARTNER SECTION */}
        <FullPageSection id="partners" label={dict.homeSections?.partners || "Đối tác & chứng chỉ"} index={4}>
          {({ isActive }) => (
            <PartnerSection
              isActive={isActive}
              data={data}
              locale={locale}
            />
          )}
        </FullPageSection>

        {/* NEWS SECTION */}
        <FullPageSection id="news" label={dict.homeSections?.news || "Tin tức & Sự kiện"} index={5}>
          {({ isActive }) => <NewsSection isActive={isActive} locale={locale} />}
        </FullPageSection>
        {/* FOOTER SECTION */}
        <FullPageSection id="contact" label={dict.homeSections?.contact || "Liên hệ"} index={6} hideDotNav noCenter>
          <Footer forceStatic={true} />
        </FullPageSection>
      </FullPageContainer>
    </main>
  );
}
