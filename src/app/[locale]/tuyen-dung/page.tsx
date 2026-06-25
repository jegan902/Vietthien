"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useFetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import { useLocalContext } from "@/setup/locale-provider";
import { useHeader } from "@/context/HeaderLayoutContext";
import styles from "./recruitment.module.css";
import Career from "./components/Career";
import HRTerm from "./components/HRTerm";
import clsx from "clsx";

const TabsLabel = {
  vi: [
    { value: "1", label: "Cơ hội nghề nghiệp" },
    { value: "2", label: "Chính sách nhân sự" },
  ],
  en: [
    { value: "1", label: "Career opportunities" },
    { value: "2", label: "HR policies" },
  ],
};

export default function RecruitmentHub() {
  const params = useParams();
  const locale = (params?.locale as string) || "vi";
  const { setHeaderStyle } = useHeader();
  const { getLabel } = useLocalContext();

  const [activeTab, setActiveTab] = useState("1");

  const { data: policiesData } = useFetchEcompage("chinh-sach-nhan-su", locale);
  const { data: careerPageInfo } = useFetchEcompage("trang-tuyen-dung", locale);

  useEffect(() => {
    setHeaderStyle({ transparent: false });
  }, [setHeaderStyle]);

  const tabs = TabsLabel[locale as "vi" | "en"] || TabsLabel.vi;

  return (
    <div className={styles.wrapper}>
      <div className={styles.banner}>
        <img src="/images/recruitment_banner.jpg" alt="Recruitment" className="absolute inset-0 w-full h-full object-cover" />
        <div className={styles.bannerOverlay} />
        <h1 className={styles.bannerTitle}>
          {locale === "vi" ? "Tuyển dụng" : "Recruitment"}
        </h1>
      </div>

      <div className={styles.container}>
        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.value}
              className={clsx(
                styles.tabBtn,
                activeTab === tab.value && styles.tabBtnActive
              )}
              onClick={() => setActiveTab(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === "2" ? (
            <div className="space-y-12">
              {policiesData?.add_on_data?.map((item: any, index: number) => (
                <HRTerm
                  key={`policy-${index}`}
                  title={item.title}
                  label={item.content}
                  index={index}
                  src={item.picture}
                />
              ))}
            </div>
          ) : (
            <Career
              data={careerPageInfo?.add_on_data || []}
              locale={locale}
            />
          )}
        </section>
      </div>
    </div>
  );
}
