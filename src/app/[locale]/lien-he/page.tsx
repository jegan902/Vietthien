import React from "react";
import { QueryClient } from "@tanstack/react-query";
import { fetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import ecompagesKeys from "@/apis/queryKeys/ecompagesKeys";
import ContactClient from "./ContactClient";
import TitleBanner from "@/components/Common/TitleBanner";
import { Metadata } from "next";

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const data = await fetchEcompage("trang-lien-he-viet-thien", locale);
  return {
    title: data?.meta_title || "Liên hệ - Việt Thiên",
    description: data?.meta_description,
    openGraph: {
      title: data?.meta_title || data?.title,
      description: data?.meta_description,
      images: [data?.picture]
    }
  };
}

export default async function LienHePage({ params: { locale } }: { params: { locale: string } }) {
  const queryClient = new QueryClient();
  const slug = "trang-lien-he-viet-thien";

  const data = await queryClient.fetchQuery({
    queryKey: ecompagesKeys.detail(slug, locale),
    queryFn: () => fetchEcompage(slug, locale),
  });

  return (
    <main>
      <TitleBanner
        label={locale === "vi" ? "Liên Hệ" : "Contact"}
        position="Contact"
        img="/images/recruitment_banner.jpg"
      />
      <ContactClient 
        detail={data} 
        locale={locale} 
      />
    </main>
  );
}
