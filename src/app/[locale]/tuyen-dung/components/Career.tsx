"use client";

import React from "react";
import { useLocalContext } from "@/setup/locale-provider";
import JobTable from "./JobTable";

interface CareerProps {
  data: any[];
  locale: string;
}

export default function Career({ data, locale }: CareerProps) {
  const { getLabel } = useLocalContext();

  const titlePage = {
    vi: getLabel("Thông tin tuyển dụng"),
    en: getLabel("Employment information"),
  }[locale as "vi" | "en"] || "Recruitment Info";

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-8 border-l-4 border-green-600 pl-4">
        {titlePage}
      </h2>
      <JobTable data={data} locale={locale} />
    </div>
  );
}
