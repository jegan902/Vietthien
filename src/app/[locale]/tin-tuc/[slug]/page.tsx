// src/app/[locale]/tin-tuc/[slug]/page.tsx

import React from "react";
import NewsDetailClient from "./NewsDetailClient";
import { fetchNewsArticle } from "@/apis/queryFunctions/news";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { slug: string; locale: string };
}): Promise<Metadata> {
  const { slug, locale } = params;
  const article = (await fetchNewsArticle(slug, locale)) as any;

  if (!article) {
    return {
      title: "Tin tức - Việt Thiên",
    };
  }

  return {
    title: article.meta_title || article.title,
    description: article.meta_description || article.description,
    openGraph: {
      title: article.meta_title || article.title,
      description: article.meta_description || article.description,
      images: [
        {
          url: appendImageUrlFromAPI({ src: article.picture, size: "l" }),
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default function NewsArticlePage({ params }: { params: { slug: string; locale: string } }) {
  const { slug, locale } = params;

  return <NewsDetailClient slug={slug} locale={locale} />;
}
