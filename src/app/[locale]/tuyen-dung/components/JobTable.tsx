"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocalContext } from "@/setup/locale-provider";
import styles from "../recruitment.module.css";

interface JobTableProps {
  data: any[];
  locale: string;
}

export default function JobTable({ data, locale }: JobTableProps) {
  const { getLabel } = useLocalContext();
  const router = useRouter();

  const labels = {
    vi: {
      thead: ["STT", "Vị trí tuyển dụng", "Ngành nghề", "Hạn nộp hồ sơ", ""],
      notification: "Hiện tại chưa có thông tin tuyển dụng nào",
      buttonSubmit: "Ứng tuyển",
    },
    en: {
      thead: ["NO.", "Vacancies", "Career", "Deadlines", ""],
      notification: "There are no job postings yet",
      buttonSubmit: "Apply",
    },
  }[locale as "vi" | "en"] || {
    thead: ["NO.", "Vacancies", "Career", "Deadlines", ""],
    notification: "There are no job postings yet",
    buttonSubmit: "Apply",
  };

  const activeJobs = data?.filter((el: any) => el.shared) || [];

  if (activeJobs.length === 0) {
    return (
      <div className="py-10 text-center text-gray-500">
        {labels.notification}
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {labels.thead.map((text, i) => (
              <th key={i} className={i === 2 ? "text-center" : i === 3 ? "text-right" : ""}>
                {text}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {activeJobs.map((item: any, index: number) => (
            <tr key={index}>
              <td className="w-[5%] text-center">{index + 1}</td>
              <td className="w-[30%]">
                <Link href={`/${locale}/tuyen-dung/${item.content_2}`} className="hover:text-green-700 transition-colors">
                  {getLabel(item.title)}
                </Link>
              </td>
              <td className="w-[30%] text-center">
                {getLabel(item.content_3)}
              </td>
              <td className="w-[20%] text-right font-light">
                {getLabel(item.summary)}
              </td>
              <td className="w-[15%]">
                <div className="flex justify-center">
                  <Link
                    href={`/${locale}/tuyen-dung/${item.content_2}`}
                    className={styles.applyBtn}
                  >
                    {labels.buttonSubmit}
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
