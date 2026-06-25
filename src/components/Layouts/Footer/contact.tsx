/* eslint-disable react/react-in-jsx-scope */
"use client";

import { postContact } from "@/apis/queryFunctions/contact";
import { usePathname } from "next/navigation";
import { dictionaries } from "@/utils/i18n";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { X } from "lucide-react";
import contactStyles from "@/app/[locale]/lien-he/contact.module.css";

interface FormValues {
  ho_ten: string;
  dien_thoai: string;
  email: string;
  dia_chi: string;
  noi_dung: string;
}

const initialValues: FormValues = {
  ho_ten: "",
  dien_thoai: "",
  email: "",
  dia_chi: "",
  noi_dung: "",
};

export default function Contact({ fontSize }: { fontSize?: string }) {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "vi";
  const dictionary = dictionaries[locale as "vi" | "en"] || dictionaries.vi;
  const [form, setForm] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submittedStatus, setSubmittedStatus] = useState<"success" | "error" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormValues, string>> = {};

    if (!form.ho_ten.trim()) {
      newErrors.ho_ten = dictionary?.footerContact?.validationName || "Vui lòng nhập họ tên của quý khách";
    }
    if (!form.email.trim()) {
      newErrors.email = dictionary?.footerContact?.validationEmail || "Vui lòng nhập email để cửa hàng liên hệ với quý khách";
    } else if (!/^\S+@\S+$/.test(form.email)) {
      newErrors.email = dictionary?.footerContact?.validationEmailInvalid || "Email không hợp lệ";
    }
    if (!form.noi_dung.trim()) {
      newErrors.noi_dung = dictionary?.footerContact?.validationContent || "Vui lòng nhập nội dung";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const contactMutation = useMutation({
    mutationFn: postContact,
    onSuccess: (rs: any) => {
      console.log("Footer contact success:", rs);
      setSubmittedStatus("success");
      setForm(initialValues);
      setErrors({});
      setIsSubmitting(false);
    },
    onError: (err: any) => {
      console.error("Footer contact error:", err);
      setSubmittedStatus("error");
      setIsSubmitting(false);
    }
  });

  const handleChange = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      contactMutation.mutate({ ...form });
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "75%",
    padding: "3px 9px",
    marginTop: 2,
    border: "1.2px solid white",
    borderRadius: 7,
    fontSize: "10px",
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "1px",
  };

  const errorStyle: React.CSSProperties = {
    color: "#e03131",
    fontSize: "10px",
    marginTop: -8,
    marginBottom: 8,
  };

  return (
    <div style={{ position: "relative", zIndex: 2 }}>
      <form onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          placeholder={dictionary?.footerContact?.placeholderName || "Họ tên *"}
          value={form.ho_ten}
          onChange={(e) => handleChange("ho_ten", e.target.value)}
        />
        {errors.ho_ten && <div style={errorStyle}>{errors.ho_ten}</div>}

        <input
          style={inputStyle}
          placeholder={dictionary?.footerContact?.placeholderPhone || "Điện thoại *"}
          value={form.dien_thoai}
          onChange={(e) => handleChange("dien_thoai", e.target.value)}
        />

        <input
          style={inputStyle}
          placeholder={dictionary?.footerContact?.placeholderEmail || "Email"}
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        {errors.email && <div style={errorStyle}>{errors.email}</div>}

        <input
          style={inputStyle}
          placeholder={dictionary?.footerContact?.placeholderAddress || "Địa chỉ"}
          value={form.dia_chi}
          onChange={(e) => handleChange("dia_chi", e.target.value)}
        />

        <textarea
          style={{ ...inputStyle, resize: "none", minHeight: 60 }}
          placeholder={dictionary?.footerContact?.placeholderContent || "Nội dung..."}
          value={form.noi_dung}
          onChange={(e) => handleChange("noi_dung", e.target.value)}
          rows={2}
        />
        {errors.noi_dung && <div style={errorStyle}>{errors.noi_dung}</div>}

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            marginTop: 6,
            height: 30,
            width: "75%",
            fontSize: "11px",
            fontWeight: "bold",
            textTransform: "uppercase",
            boxShadow: "10px 10px 8px rgba(0, 0, 0, 0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f97316",
            color: "#fff",
            border: "none",
            borderRadius: 7,
            cursor: "pointer",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#FFCD00")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#f97316")}
        >
          {isSubmitting 
            ? (dictionary?.footerContact?.submittingBtn || "ĐANG GỬI...") 
            : (dictionary?.footerContact?.submitBtn || "Gửi liên hệ")} →
        </button>
      </form>

      {/* Signature Split Modal Popup */}
      {submittedStatus && (
        <div className={contactStyles.modalOverlay}>
          <div className={contactStyles.modalContent}>
            <div className={contactStyles.modalLeft}>
              <div className={contactStyles.emojiWrapper}>
                {submittedStatus === "success" ? (
                  <>
                    <svg className={contactStyles.svgCheckmark} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                      <path fill="none" stroke="#12854f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="M14 27l7 7 17-17" />
                    </svg>
                    {/* Firework Sparkles */}
                    <span className={`${contactStyles.sparkle} ${contactStyles.sparkle1}`} />
                    <span className={`${contactStyles.sparkle} ${contactStyles.sparkle2}`} />
                    <span className={`${contactStyles.sparkle} ${contactStyles.sparkle3}`} />
                    <span className={`${contactStyles.sparkle} ${contactStyles.sparkle4}`} />
                    <span className={`${contactStyles.sparkle} ${contactStyles.sparkle5}`} />
                    <span className={`${contactStyles.sparkle} ${contactStyles.sparkle6}`} />
                    <span className={`${contactStyles.sparkle} ${contactStyles.sparkle7}`} />
                    <span className={`${contactStyles.sparkle} ${contactStyles.sparkle8}`} />
                  </>
                ) : (
                  <svg className={contactStyles.svgError} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                    <path className={contactStyles.svgErrorPath1} fill="none" stroke="#e53e3e" strokeWidth="5" strokeLinecap="round" d="M16 16l20 20" />
                    <path className={contactStyles.svgErrorPath2} fill="none" stroke="#e53e3e" strokeWidth="5" strokeLinecap="round" d="M36 16L16 36" />
                  </svg>
                )}
              </div>
              <div className={contactStyles.leftBgDecoration} />
            </div>

            <div className={contactStyles.modalRight}>
              <button
                className={contactStyles.modalCloseBtn}
                onClick={() => setSubmittedStatus(null)}
                type="button"
              >
                <X size={16} />
              </button>

              <div>
                <h3 className={contactStyles.modalTitle}>
                  {submittedStatus === "success"
                    ? (locale === "vi" ? "Gửi thành công!" : "Well Done!")
                    : (locale === "vi" ? "Gửi thất bại!" : "Submission Failed!")}
                </h3>
                
                <p className={contactStyles.modalDesc}>
                  {submittedStatus === "success"
                    ? (locale === "vi"
                        ? "Cảm ơn bạn đã liên hệ với Viet Thien. Chúng tôi đã tiếp nhận thông tin và sẽ phản hồi lại bạn trong thời gian sớm nhất."
                        : "Thank you for contacting Viet Thien. We have received your information and will respond to you as soon as possible.")
                    : (locale === "vi"
                        ? "Đã xảy ra lỗi trong quá trình gửi. Vui lòng thử lại sau."
                        : "An error occurred during submission. Please try again later.")}
                </p>
              </div>

              <div className={contactStyles.modalFooter}>
                <button
                  type="button"
                  className={contactStyles.modalActionBtn}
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
  );
}
