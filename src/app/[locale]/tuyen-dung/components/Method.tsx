"use client";

import React from "react";
import { useFetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import { useLocalContext } from "@/setup/locale-provider";
import sanitizeDOMData from "@/utils/sanitizeDOMData";
import styles from "../recruitment.module.css";

interface MethodProps {
  locale: string;
}

export default function Method({ locale }: MethodProps) {
  const { getLabel } = useLocalContext();
  const { data } = useFetchEcompage("hinh-thuc-nop-ho-so", locale);

  const labels = {
    vi: {
      title: "Hình thức nộp hồ sơ",
    },
    en: {
      title: "How to apply with us?",
    },
  }[locale as "vi" | "en"] || { title: "How to apply?" };

  return (
    <div className="px-4 mt-10 lg:mt-0">
      <div className="bg-white text-center py-3 mb-3 shadow-sm border rounded-lg">
        <h2 className="text-lg font-bold text-gray-700">
          {getLabel(labels.title)}
        </h2>
      </div>
      <div className="bg-gray-50 border rounded-lg p-6 min-h-[400px] max-h-[600px] overflow-y-auto">
        {data && (
          <div className="prose prose-sm max-w-none text-gray-700">
            {sanitizeDOMData(data?.content || "")}
          </div>
        )}
      </div>
    </div>
  );
}
