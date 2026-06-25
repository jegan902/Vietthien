"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useFetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import { useLocalContext } from "@/setup/locale-provider";
import sanitizeDOMData from "@/utils/sanitizeDOMData";
import { useHeader } from "@/context/HeaderLayoutContext";
import styles from "../recruitment.module.css";
import ApplyModal from "../components/ApplyModal";
import FormApply from "../components/FormApply";
import { toast } from "react-toastify";

export default function DetailTuyenDung() {
  const params = useParams();
  const slug = params?.slug as string;
  const locale = (params?.locale as string) || "vi";

  const { setHeaderStyle } = useHeader();
  const { getLabel } = useLocalContext();
  const { data: pageInfo } = useFetchEcompage("trang-tuyen-dung", locale);

  const [jobData, setJobData] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setHeaderStyle({ transparent: false });
  }, [setHeaderStyle]);

  useEffect(() => {
    if (pageInfo?.add_on_data) {
      const job = pageInfo.add_on_data.find((item: any) => item.content_2 === slug);
      setJobData(job);
    }
  }, [pageInfo, slug]);

  const labels = {
    vi: {
      notifySuccess: "Ứng tuyển thành công. ZenGroup sẽ liên lạc với bạn trong thời gian sớm nhất",
      notifyError: "Ứng tuyển không thành công. Vui lòng tải lại trang và thử lại",
      buttonApply: "Ứng tuyển ngay",
      titleForm: "THÔNG TIN CÁ NHÂN",
      subTitleForm: "Ứng viên vui lòng điền đầy đủ thông tin vào các mục có dấu (*)",
    },
    en: {
      notifySuccess: "Successful application. ZenGroup will contact you as soon as possible",
      notifyError: "Application failed. Please reload the page and try again",
      buttonApply: "Apply Now",
      titleForm: "PERSONAL INFORMATION",
      subTitleForm: "Please fill in all fields marked with an asterisk (*).",
    }
  }[locale as "vi" | "en"] || labels_vi_fallback;

  const onCallBack = (res: any) => {
    if (res) {
      setIsModalOpen(false);
      toast.success(labels.notifySuccess);
    } else {
      toast.error(labels.notifyError);
    }
  };

  if (!jobData) {
    return <div className={styles.wrapper}><div className={styles.container}>Loading...</div></div>;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.banner}>
        <img src="/images/recruitment_banner.jpg" alt="Banner" className="absolute inset-0 w-full h-full object-cover" />
        <div className={styles.bannerOverlay} />
        <h1 className={styles.bannerTitle}>{getLabel(jobData.title)}</h1>
      </div>

      <div className={styles.container}>
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-16 mb-12">
          <div className="mb-10 pb-8 border-b">
            <h2 className={styles.jobTitle}>
              {getLabel(jobData.title)}
            </h2>
            <div className={styles.jobSubtitle}>
              <span className="text-success font-semibold px-3 py-1 bg-green-50 rounded-md text-sm">
                {getLabel(jobData.content_3)}
              </span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-500 italic">
                {locale === "vi" ? "Hạn nộp: " : "Deadline: "}
                {getLabel(jobData.summary)}
              </span>
            </div>
          </div>

          <div className={`${styles.jobContent} text-lg`}>
            {sanitizeDOMData(jobData.content || "")}
          </div>

          <div className={styles.buttonContainer}>
            <button
              onClick={() => setIsModalOpen(true)}
              className={styles.applyButton}
            >
              {locale === "vi" ? "Ứng tuyển ngay" : "Apply"}
            </button>
            <p className={styles.applyHint}>
              {locale === "vi"
                ? "Ứng tuyển chỉ mất 2 phút"
                : "Apply in just 2 minutes"}
            </p>
          </div>
        </div>
      </div>

      <ApplyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={
          <div>
            <h2 className={styles.modalTitle}>{labels.titleForm}</h2>
            <p className={styles.modalSubtitle}>{labels.subTitleForm}</p>
          </div>
        }
      >
        <FormApply
          vi_tri={jobData.title}
          nganh_nghe={jobData.content_3}
          callback={onCallBack}
          locale={locale}
        />
      </ApplyModal>
    </div>
  );
}

const labels_vi_fallback = {
  notifySuccess: "Ứng tuyển thành công. ZenGroup sẽ liên lạc với bạn trong thời gian sớm nhất",
  notifyError: "Ứng tuyển không thành công. Vui lòng tải lại trang và thử lại",
  buttonApply: "Ứng tuyển ngay",
  titleForm: "THÔNG TIN CÁ NHÂN",
  subTitleForm: "Ứng viên vui lòng điền đầy đủ thông tin vào các mục có dấu (*)",
};
