"use client";

import React from "react";
import Image from "next/image";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import sanitizeDOMData from "@/utils/sanitizeDOMData";
import { useResponsive } from "@/hooks/useResponsive";

export default function InfoSection({ data }: { data: any }) {
  const { isMobile, isDesktop } = useResponsive();
  const gioiThieu = data?.add_on_data?.[0] || {};
  const tamNhin = data?.add_on_data?.[1] || {};
  const suMenh = data?.add_on_data?.[2] || {};

  return (
    <div className="bg-white py-32 px-4">
      <div className="max-w-4xl mx-auto space-y-24">
        
        {/* Intro */}
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-10 text-slate-800">
            {sanitizeDOMData(gioiThieu?.title)}
          </h2>
          <div 
            className="text-lg md:text-xl text-slate-600 leading-relaxed text-justify"
            dangerouslySetInnerHTML={{ __html: gioiThieu?.content }}
          />
        </div>

        <div className="h-px bg-slate-100" />

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Vision */}
          <div>
            <h2 className="text-2xl md:text-3xl font-black mb-6 text-green-700">
              {sanitizeDOMData(tamNhin?.title)}
            </h2>
            <div className="text-lg text-slate-600 leading-relaxed text-justify">
              {sanitizeDOMData(tamNhin?.content)}
            </div>
          </div>

          {/* Mission */}
          <div>
            <h2 className="text-2xl md:text-3xl font-black mb-6 text-green-700">
              {sanitizeDOMData(suMenh?.title)}
            </h2>
            <div className="text-lg text-slate-600 leading-relaxed text-justify">
              {sanitizeDOMData(suMenh?.content)}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
