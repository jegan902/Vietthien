"use client";

import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { postContact } from "@/apis/queryFunctions/contact";
import { useFetchAppInfo } from "@/apis/queryFunctions/appInfo";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import styles from "./contact.module.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { dictionaries, Locale } from "@/utils/i18n";
import { useLocalContext } from "@/setup/locale-provider";
import { Check, X } from "lucide-react";

interface ContactClientProps {
  detail: any;
  locale: string;
}

export default function ContactClient({ detail, locale }: ContactClientProps) {
  const dict = dictionaries[locale as Locale] || dictionaries.vi;
  const { getLabel } = useLocalContext();
  const { data: appInfo } = useFetchAppInfo();
  const [activeMapIndex, setActiveMapIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState<"success" | "error" | null>(null);
  const [submittedData, setSubmittedData] = useState<any>(null);

  const [formData, setFormData] = useState({
    ho_ten: "",
    dien_thoai: "",
    email: "",
    dia_chi: "",
    noi_dung: "",
  });

  const [errors, setErrors] = useState<any>({});

  // Auto-dismiss notification after 5 seconds
  React.useEffect(() => {
    if (submittedStatus) {
      const timer = setTimeout(() => {
        setSubmittedStatus(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submittedStatus]);

  const validate = () => {
    const newErrors: any = {};
    if (!formData.ho_ten) newErrors.ho_ten = dict.contactPage?.validationFullName || "Vui lòng nhập họ tên";
    
    if (!formData.email) {
      newErrors.email = dict.contactPage?.validationEmail || "Vui lòng nhập email";
    } else if (!/^\S+@\S+$/.test(formData.email)) {
      newErrors.email = dict.contactPage?.validationEmailInvalid || "Email không hợp lệ";
    }

    if (!formData.dien_thoai) {
      newErrors.dien_thoai = dict.contactPage?.validationPhone || "Vui lòng nhập số điện thoại";
    } else {
      const phoneNoSpace = formData.dien_thoai.replace(/\s+/g, "");
      const vnPhoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
      const generalPhoneRegex = /^[0-9+]{9,11}$/;
      if (!vnPhoneRegex.test(phoneNoSpace) && !generalPhoneRegex.test(phoneNoSpace)) {
        newErrors.dien_thoai = dict.contactPage?.validationPhoneInvalid || "Số điện thoại không hợp lệ";
      }
    }

    if (!formData.noi_dung) newErrors.noi_dung = dict.contactPage?.validationMessage || "Vui lòng nhập nội dung";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const contactMutation = useMutation({
    mutationFn: postContact,
    onSuccess: (rs: any) => {
      console.log("Contact submission response:", rs);
      setSubmittedData({ ...formData });
      setSubmittedStatus("success");
      setFormData({
        ho_ten: "",
        dien_thoai: "",
        email: "",
        dia_chi: "",
        noi_dung: "",
      });
      setIsSubmitting(false);
    },
    onError: (err: any) => {
      console.error("Contact submission error:", err);
      toast.error(locale === "vi" ? "Đã xảy ra lỗi khi gửi. Vui lòng thử lại!" : "An error occurred during submission. Please try again!");
      setSubmittedStatus("error");
      setIsSubmitting(false);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      contactMutation.mutate(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "dien_thoai") {
      const sanitized = value.replace(/[^0-9+\s]/g, "");
      setFormData(prev => ({ ...prev, [name]: sanitized }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev: any) => ({ ...prev, [name]: "" }));
    }
  };

  const contactImage = appendImageUrlFromAPI({
    src: detail?.add_on_data_3?.[0]?.picture,
  });

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left: Info Card */}
          <div className={styles.infoCard}>
            <div
              className={styles.infoBg}
              style={{ backgroundImage: `url(${contactImage})` }}
            />
            <div className={styles.infoOverlay}>
              <div className={styles.infoContent}>
                <div className={styles.infoList}>
                  {detail?.add_on_data_2?.filter((el: any) => el.shared).map((item: any, idx: number) => (
                    <div key={idx} className={styles.infoItem}>
                      <span className={styles.infoLabel}>{item.title}</span>
                      <span className={styles.infoValue}>{item.summary}</span>
                    </div>
                  ))}
                  <div className={styles.infoItem}>
                    <span className={styles.infoValue}><b>Email:</b> {appInfo?.email}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoValue}>
                      <b>{locale === "vi" ? "Văn phòng:" : "Office:"}</b> {locale === "vi" ? appInfo?.address : appInfo?.address_en}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form Card */}
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <h1 className={styles.formTitle}>{detail?.meta_title || "Liên hệ"}</h1>
              <p className={styles.formDesc}>{detail?.meta_description}</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className={styles.inputField}>
                  <label>{dict.contactPage?.fullName || "Họ và tên"} *</label>
                  <input 
                    type="text" 
                    name="ho_ten"
                    value={formData.ho_ten}
                    onChange={handleChange}
                    placeholder={dict.contactPage?.placeholderFullName || "Họ và tên"}
                  />
                  {errors.ho_ten && <span className={styles.errorMsg}>{errors.ho_ten}</span>}
                </div>
                <div className={styles.inputField}>
                  <label>{dict.contactPage?.phone || "Số điện thoại"} *</label>
                  <input 
                    type="text" 
                    name="dien_thoai"
                    value={formData.dien_thoai}
                    onChange={handleChange}
                    placeholder={dict.contactPage?.placeholderPhone || "Số điện thoại liên hệ"}
                  />
                  {errors.dien_thoai && <span className={styles.errorMsg}>{errors.dien_thoai}</span>}
                </div>

              <div className={styles.inputField}>
                <label>{dict.contactPage?.email || "Email"} *</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={dict.contactPage?.placeholderEmail || "Địa chỉ email"}
                />
                {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
              </div>

              <div className={styles.inputField}>
                <label>{dict.contactPage?.address || "Địa chỉ"}</label>
                <input 
                  type="text" 
                  name="dia_chi"
                  value={formData.dia_chi}
                  onChange={handleChange}
                  placeholder={dict.contactPage?.placeholderAddress || "Địa chỉ liên hệ"}
                />
              </div>

              <div className={styles.inputField}>
                <label>{dict.contactPage?.message || "Ý kiến"} *</label>
                <textarea 
                  name="noi_dung"
                  rows={3}
                  value={formData.noi_dung}
                  onChange={handleChange}
                  placeholder={dict.contactPage?.placeholderMessage || "Nhập nội dung ở đây..."}
                />
                {errors.noi_dung && <span className={styles.errorMsg}>{errors.noi_dung}</span>}
              </div>

              <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting 
                  ? (dict.contactPage?.submittingBtn || "ĐANG GỬI...") 
                  : (dict.contactPage?.submitBtn || "GỬI THÔNG TIN")}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom: Map Section */}
        <div className={styles.mapSection}>
          <div className={styles.mapHeader}>
            <h2 className={styles.mapTitle}>{dict.contactPage?.factoryListTitle || "DANH SÁCH NHÀ MÁY VIỆT THIÊN"}</h2>
          </div>

          <div className={styles.mapGrid}>
            <div className={styles.locationList}>
              {detail?.add_on_data?.filter((el: any) => el.shared).map((item: any, i: number) => (
                <div
                  key={i}
                  className={`${styles.locationItem} ${activeMapIndex === i ? styles.activeLocation : ""}`}
                  onClick={() => setActiveMapIndex(i)}
                >
                  <div className={styles.locTitle}>{item.title}</div>
                  <div className={styles.locAddr}>{item.summary}</div>
                  {item.content_2 && (
                    <div className={styles.locPhone}>
                      <span>{dict.contactPage?.telLabel || "SĐT"}:</span> {item.content_2}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className={styles.mapContent}>
              <div
                className={styles.mapIframe}
                dangerouslySetInnerHTML={{ __html: detail?.add_on_data?.[activeMapIndex]?.content }}
              />
            </div>
          </div>
        </div>
        <ToastContainer position="bottom-right" />

        {submittedStatus && (
          <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
              {/* Left Column: Slanted banner with checkmark & sparkles */}
              <div
                className={`${styles.modalLeft} ${
                  submittedStatus === "success" ? styles.modalLeftSuccess : styles.modalLeftError
                }`}
              >
                <div className={styles.emojiWrapper}>
                  {submittedStatus === "success" ? (
                    <>
                      <svg className={styles.svgCheckmark} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                        <path fill="none" stroke="#12854f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="M14 27l7 7 17-17" />
                      </svg>
                      {/* Firework Sparkles */}
                      <span className={`${styles.sparkle} ${styles.sparkle1}`} />
                      <span className={`${styles.sparkle} ${styles.sparkle2}`} />
                      <span className={`${styles.sparkle} ${styles.sparkle3}`} />
                      <span className={`${styles.sparkle} ${styles.sparkle4}`} />
                      <span className={`${styles.sparkle} ${styles.sparkle5}`} />
                      <span className={`${styles.sparkle} ${styles.sparkle6}`} />
                      <span className={`${styles.sparkle} ${styles.sparkle7}`} />
                      <span className={`${styles.sparkle} ${styles.sparkle8}`} />
                    </>
                  ) : (
                    <svg className={styles.svgError} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                      <path className={styles.svgErrorPath1} fill="none" stroke="#e53e3e" strokeWidth="5" strokeLinecap="round" d="M16 16l20 20" />
                      <path className={styles.svgErrorPath2} fill="none" stroke="#e53e3e" strokeWidth="5" strokeLinecap="round" d="M36 16L16 36" />
                    </svg>
                  )}
                </div>
                <div className={styles.leftBgDecoration} />
              </div>

              {/* Right Column: Title, Message, Data Mockup */}
              <div className={styles.modalRight}>
                {/* Close Button X at Top Right */}
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={() => setSubmittedStatus(null)}
                >
                  <X size={16} />
                </button>

                <div>
                  <h3 className={styles.modalTitle}>
                    {submittedStatus === "success"
                      ? (locale === "vi" ? "Gửi thành công!" : "Well Done!")
                      : (locale === "vi" ? "Gửi thất bại!" : "Submission Failed!")}
                  </h3>
                  
                  <p className={styles.modalDesc}>
                    {submittedStatus === "success"
                      ? (locale === "vi"
                          ? "Cảm ơn bạn đã liên hệ với Viet Thien. Chúng tôi đã tiếp nhận thông tin và sẽ phản hồi lại bạn trong thời gian sớm nhất."
                          : "Thank you for contacting Viet Thien. We have received your information and will respond to you as soon as possible.")
                      : (locale === "vi"
                          ? "Đã xảy ra lỗi trong quá trình gửi. Vui lòng thử lại sau."
                          : "An error occurred during submission. Please try again later.")}
                  </p>
                </div>

                <div className={styles.modalFooter}>
                  <button
                    type="button"
                    className={styles.modalActionBtn}
                    onClick={() => setSubmittedStatus(null)}
                  >
                    {locale === "vi" ? "Đóng" : "Close"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
