"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useForm, useFieldArray } from "react-hook-form";
import { useFetchListCity, fetchListDistrict } from "@/apis/queryFunctions/address";
import { postJobApplications } from "@/apis/queryFunctions/jobApplications";
import { useLocale } from "@/setup/locale-provider";
import { Check, X, Upload } from "lucide-react";
import styles from "../recruitment.module.css";
import contactStyles from "@/app/[locale]/lien-he/contact.module.css";
import clsx from "clsx";

export default function FormApply({
  vi_tri = "",
  nganh_nghe = "",
  callback = () => { },
  cv_applied = null,
  locale = "vi"
}: any) {
  const [avatar, setAvatar] = useState<File | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [kvctDistricts, setKvctDistricts] = useState<any[]>([]);
  const [nvlvDistricts, setNvlvDistricts] = useState<any[]>([]);
  const [submittedStatus, setSubmittedStatus] = useState<"success" | "error" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successResponse, setSuccessResponse] = useState<any>(null);

  const { data: cities } = useFetchListCity();
  const { t } = useLocale();

  const labels = {
    vi: {
      title: "Thông tin cá nhân",
      subTitle: "Ứng viên vui lòng điền đầy đủ thông tin vào các mục có dấu (*)",
      buttonSubmit: "Hoàn thành ứng tuyển",
      fields: {
        ten: { label: "Họ và tên", placeholder: "Nguyễn Văn A" },
        gioi_tinh: { label: "Giới tính", value: ["Nam", "Nữ"] },
        avatar: { label: "Tải hình ảnh", subLabel: "Upload hình ảnh của bạn (NẾU CÓ)", notify: "Vui lòng upload file nhỏ hơn 5mb" },
        cmnd: { label: "CMND/CCCD", placeholder: "VD: 0258369147" },
        ngay_sinh: { label: "Ngày sinh", placeholder: "VD: 04/02/1999" },
        sdt: { label: "Điện thoại", placeholder: "Số điện thoại của bạn" },
        email: { label: "Email", placeholder: "VD: info@zengroup.com" },
        thu_nhap: { label: "Thu nhập mong muốn", placeholder: "Chỉ điền số (VND)" },
        located_city: { label: "Khu vực cư trú hiện tại", placeholder: "-- Tỉnh/Thành phố --" },
        located_district: { label: " ", placeholder: "Quận/Huyện" },
        expected_city: { label: "Nguyện vọng làm việc tại", placeholder: "-- Tỉnh/Thành phố --" },
        expected_district: { label: " ", placeholder: "Quận/Huyện" },
        introduced_by: { label: "Người giới thiệu (nếu có)", placeholder: "Nguyễn Văn A" },
        introduced_by_department: { label: "Phòng ban", placeholder: "Phòng ban" },
        labelEducate: "TRÌNH ĐỘ HỌC VẤN",
        subLabelEducate: "Ứng viên vui lòng điền thông tin trình độ học vấn cao nhất.",
        truong: { label: "Trường", placeholder: "Trường" },
        nganh: { label: "Ngành", placeholder: "Ngành học" },
        bang_cap: {
          label: "Hệ", placeholder: "-- Chọn bằng cấp --",
          value: ["Thạc sĩ", "Đại học", "Cao đẳng", "Trung cấp", "THPT", "THCS"]
        },
        kinh_nghiem: {
          label: "KINH NGHIỆM LÀM VIỆC",
          subLabel: "Ứng viên vui lòng điền thông tin 03 nơi làm việc gần nhất (NẾU CÓ)",
          ten_cty: { label: "Tên công ty", placeholder: "Công ty đã từng làm việc" },
          vi_tri: { label: "Vị trí", placeholder: "Vị trí" },
          start_date: { label: "Thời gian bắt đầu", placeholder: "VD: 20/10/2020" },
          end_date: { label: "Thời gian kết thúc", placeholder: "VD: 20/10/2021" },
          reason: { label: "Nguyên nhân nghỉ việc", placeholder: "Nguyên nhân nghỉ việc" },
          buttonAdd: "Thêm nơi làm việc",
          buttonRemove: "Xóa nơi làm việc",
        },
        cv: {
          label: "CV ỨNG TUYỂN",
          subLabel: "Để thông tin thêm chi tiết, ứng viên có thể đính kèm file hồ sơ (NẾU CÓ - file Word hoặc PDF, nhỏ hơn 5MB)",
          button: "Tải CV có sẵn",
          notify: "Vui lòng upload file nhỏ hơn 5mb",
        },
      }
    },
    en: {
      title: "Personal Information",
      subTitle: "Please fill in all fields marked with an asterisk (*)",
      buttonSubmit: "Submit application",
      fields: {
        ten: { label: "Full Name", placeholder: "E.g. Join Hiddleston" },
        gioi_tinh: { label: "Gender", value: ["Male", "Female"] },
        avatar: { label: "Upload Avatar", subLabel: "Upload your picture (optional)", notify: "Please upload files smaller than 5mb" },
        cmnd: { label: "Your ID", placeholder: "Your ID" },
        ngay_sinh: { label: "Date of birth", placeholder: "E.g. 02/04/1999" },
        sdt: { label: "Phone", placeholder: "Your phone number" },
        email: { label: "Email", placeholder: "E.g. info@zengroup.com" },
        thu_nhap: { label: "Desired income", placeholder: "Enter number only (VND)" },
        located_city: { label: "Current residential area", placeholder: "-- Province/City --" },
        located_district: { label: " ", placeholder: "District" },
        expected_city: { label: "Desire to work at", placeholder: "-- Province/City --" },
        expected_district: { label: " ", placeholder: "District" },
        introduced_by: { label: "Referrer (if any)", placeholder: "E.g. Join Hiddleston" },
        introduced_by_department: { label: "Department", placeholder: "Department" },
        labelEducate: "ACADEMIC LEVEL",
        subLabelEducate: "Candidates please fill in the information about the highest education level.",
        truong: { label: "School", placeholder: "School" },
        nganh: { label: "Majors", placeholder: "Majors" },
        bang_cap: {
          label: "Degree", placeholder: "-- Choose a degree --",
          value: ["Master", "University", "College", "Intermediate", "High School", "Middle School"]
        },
        kinh_nghiem: {
          label: "WORK EXPERIENCE",
          subLabel: "Candidates please fill in the information of the nearest 03 workplaces (Optional).",
          ten_cty: { label: "Company name", placeholder: "Company used to work" },
          vi_tri: { label: "Position", placeholder: "Position" },
          start_date: { label: "Start from", placeholder: "E.g. 10/20/2020" },
          end_date: { label: "Until", placeholder: "E.g. 10/20/2021" },
          reason: { label: "Reasons for leaving work", placeholder: "Reason for leaving this job" },
          buttonAdd: "More workplaces",
          buttonRemove: "Delete workplace",
        },
        cv: {
          label: "CV APPLY",
          subLabel: "For more information, candidates can attach their application file (Optional - Word or PDF file, smaller than 5MB)",
          button: "Upload an existing CV",
          notify: "Please upload files smaller than 5mb",
        },
      }
    }
  }[locale as "vi" | "en"] || labels_fallback;

  const { register, handleSubmit, control, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      ten: cv_applied?.ten || "",
      gioi_tinh: cv_applied?.gioi_tinh || "Nam",
      cmnd: cv_applied?.cmnd || "",
      ngay_sinh: cv_applied?.ngay_sinh ? new Date(cv_applied?.ngay_sinh).toISOString().split('T')[0] : "",
      sdt: cv_applied?.sdt || "",
      email: cv_applied?.email || "",
      thu_nhap: cv_applied?.thu_nhap || "0",
      located_city: "Hồ Chí Minh",
      located_district: "",
      expected_city: "Hồ Chí Minh",
      expected_district: "",
      introduced_by: "",
      introduced_by_department: "",
      truong: cv_applied?.truong || "",
      nganh: cv_applied?.nganh || "",
      bang_cap: cv_applied?.bang || "",
      kinh_nghiem: [],
      vi_tri,
      nganh_nghe,
    }
  });

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
    control,
    name: "kinh_nghiem" as any
  });

  const watchLocatedCity = watch("located_city");
  const watchExpectedCity = watch("expected_city");

  useEffect(() => {
    if (watchLocatedCity) {
      fetchListDistrict(watchLocatedCity).then(res => {
        setKvctDistricts(res || []);
      });
    }
  }, [watchLocatedCity]);

  useEffect(() => {
    if (watchExpectedCity) {
      fetchListDistrict(watchExpectedCity).then(res => {
        setNvlvDistricts(res || []);
      });
    }
  }, [watchExpectedCity]);

  const onAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert(labels.fields.avatar.notify);
        return;
      }
      setAvatar(file);
    }
  };

  const onCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert(labels.fields.cv.notify);
        return;
      }
      setCvFile(file);
    }
  };

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const res = await postJobApplications(avatar, cvFile, data);
      setSuccessResponse(res);
      setSubmittedStatus("success");
    } catch (error) {
      console.error(error);
      setSubmittedStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    const isSuccess = submittedStatus === "success";
    setSubmittedStatus(null);
    if (isSuccess) {
      callback(successResponse || true);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.formGrid}>
        {/* ========================= PERSONAL INFO ========================= */}
        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.ten.label}
          </label>
          <input {...register("ten", { required: true })} placeholder={labels.fields.ten.placeholder}
            className={styles.input} /> {errors.ten && (<p className={styles.errorText}> Vui lòng nhập họ tên </p>)}
        </div>
        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.gioi_tinh.label}
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input type="radio" value="Nam" {...register("gioi_tinh")} /> {
                labels.fields.gioi_tinh.value[0]}
            </label>
            <label className={styles.radioLabel}>
              <input type="radio" value="Nữ" {...register("gioi_tinh")} />
              {labels.fields.gioi_tinh.value[1]}
            </label>
          </div>
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            {labels.fields.avatar.label}
          </label>
          <div className="flex flex-col">
            <button
              type="button"
              className={styles.actionButton}
              onClick={() => document.getElementById("avatar-input")?.click()}
            >
              {avatar ? avatar.name : labels.fields.avatar.label}
            </button>
            <input
              id="avatar-input"
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={onAvatarChange}
            />
            <p className="text-xs text-gray-500 mt-1">{labels.fields.avatar.subLabel}</p>
          </div>
        </div> {/* ========================= CMND - DATE - PHONE ========================= */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            {labels.fields.cmnd.label}
          </label>
          <input {...register("cmnd")} placeholder={labels.fields.cmnd.placeholder} className={styles.input} />
        </div>
        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.ngay_sinh.label}
          </label>
          <input {...register("ngay_sinh", { required: true })} placeholder={labels.fields.ngay_sinh.placeholder} className={styles.input} />
        </div>
        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.sdt.label}
          </label>
          <input {...register("sdt", { required: true, pattern: /^[0-9]{10,11}$/ })} placeholder={labels.fields.sdt.placeholder} className={styles.input} />
        </div>
        {/* ========================= EMAIL - SALARY ========================= */}
        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.email.label}
          </label>

          <input
            type="email"
            {...register("email", {
              required: true,
              pattern: /^\S+@\S+$/i
            })}
            placeholder={labels.fields.email.placeholder}
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            {labels.fields.thu_nhap.label}
          </label>

          <input
            type="number"
            {...register("thu_nhap")}
            placeholder={labels.fields.thu_nhap.placeholder}
            className={styles.input}
          />
        </div>

        {/* FIX SCROLL */}
        <div className="hidden lg:block" />

        {/* ========================= CURRENT LOCATION ========================= */}
        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.located_city.label}
          </label>

          <select
            {...register("located_city")}
            className={clsx(styles.input, styles.select)}
          >
            {cities?.map((city: any) => (
              <option
                key={city.ten_tinh_thanh}
                value={city.ten_tinh_thanh}
              >
                {city.ten_tinh_thanh}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>&nbsp;</label>

          <select
            {...register("located_district")}
            className={clsx(styles.input, styles.select)}
          >
            <option value="">
              {labels.fields.located_district.placeholder}
            </option>

            {kvctDistricts.map((d: any) => (
              <option
                key={d.ten_quan_huyen}
                value={d.ten_quan_huyen}
              >
                {d.ten_quan_huyen}
              </option>
            ))}
          </select>
        </div>

        {/* FIX SCROLL */}
        <div className="hidden lg:block" />

        {/* ========================= EXPECTED LOCATION ========================= */}
        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.expected_city.label}
          </label>

          <select
            {...register("expected_city")}
            className={clsx(styles.input, styles.select)}
          >
            {cities?.map((city: any) => (
              <option
                key={city.ten_tinh_thanh}
                value={city.ten_tinh_thanh}
              >
                {city.ten_tinh_thanh}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>&nbsp;</label>

          <select
            {...register("expected_district")}
            className={clsx(styles.input, styles.select)}
          >
            <option value="">
              {labels.fields.expected_district.placeholder}
            </option>

            {nvlvDistricts.map((d: any) => (
              <option
                key={d.ten_quan_huyen}
                value={d.ten_quan_huyen}
              >
                {d.ten_quan_huyen}
              </option>
            ))}
          </select>
        </div>

        {/* FIX SCROLL */}
        <div className="hidden lg:block" />

        {/* ========================= REFERRAL ========================= */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            {labels.fields.introduced_by.label}
          </label>

          <input
            {...register("introduced_by")}
            placeholder={labels.fields.introduced_by.placeholder}
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            {labels.fields.introduced_by_department.label}
          </label>

          <input
            {...register("introduced_by_department")}
            placeholder={labels.fields.introduced_by_department.placeholder}
            className={styles.input}
          />
        </div>

        {/* FIX SCROLL */}
        <div className="hidden lg:block" />

        {/* ========================= EDUCATION ========================= */}
        <div className={styles.sectionTitle}>
          <h3>{labels.fields.labelEducate}</h3>
          <p className={styles.sectionSubtitle}>{labels.fields.subLabelEducate}</p>
        </div>

        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.truong.label}
          </label>
          <input
            {...register("truong", { required: true })}
            placeholder={labels.fields.truong.placeholder}
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            {labels.fields.nganh.label}
          </label>
          <input
            {...register("nganh")}
            placeholder={labels.fields.nganh.placeholder}
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={clsx(styles.label, styles.required)}>
            {labels.fields.bang_cap.label}
          </label>
          <select
            {...register("bang_cap", { required: true })}
            className={clsx(styles.input, styles.select)}
          >
            <option value="">{labels.fields.bang_cap.placeholder}</option>
            {labels.fields.bang_cap.value.map((v: string) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        {/* ========================= EXPERIENCE ========================= */}
        <div className={styles.sectionTitle}>
          <h3>{labels.fields.kinh_nghiem.label}</h3>
          <p className={styles.sectionSubtitle}>{labels.fields.kinh_nghiem.subLabel}</p>
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <div className="space-y-8">
            {expFields.map((field, index) => (
              <div key={field.id} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
                  <div>
                    <label className={styles.label}>{labels.fields.kinh_nghiem.ten_cty.label}</label>
                    <input
                      {...register(`kinh_nghiem.${index}.ten_cty` as any)}
                      placeholder={labels.fields.kinh_nghiem.ten_cty.placeholder}
                      className={styles.input}
                    />
                  </div>
                  <div>
                    <label className={styles.label}>{labels.fields.kinh_nghiem.vi_tri.label}</label>
                    <input
                      {...register(`kinh_nghiem.${index}.vi_tri` as any)}
                      placeholder={labels.fields.kinh_nghiem.vi_tri.placeholder}
                      className={styles.input}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
                  <div>
                    <label className={styles.label}>{labels.fields.kinh_nghiem.start_date.label}</label>
                    <input
                      {...register(`kinh_nghiem.${index}.start_date` as any)}
                      placeholder={labels.fields.kinh_nghiem.start_date.placeholder}
                      className={styles.input}
                    />
                  </div>
                  <div>
                    <label className={styles.label}>{labels.fields.kinh_nghiem.end_date.label}</label>
                    <input
                      {...register(`kinh_nghiem.${index}.end_date` as any)}
                      placeholder={labels.fields.kinh_nghiem.end_date.placeholder}
                      className={styles.input}
                    />
                  </div>
                </div>

                <div>
                  <label className={styles.label}>{labels.fields.kinh_nghiem.reason.label}</label>
                  <textarea
                    {...register(`kinh_nghiem.${index}.reason` as any)}
                    placeholder={labels.fields.kinh_nghiem.reason.placeholder}
                    className={clsx(styles.input, "h-24")}
                    style={{ minHeight: '96px', resize: 'vertical' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '16px' }}>
                  {index === expFields.length - 1 && expFields.length < 3 && (
                    <button
                      type="button"
                      onClick={() => appendExp({ ten_cty: "", vi_tri: "", start_date: "", end_date: "", reason: "" })}
                      className={styles.actionButton}
                    >
                      {labels.fields.kinh_nghiem.buttonAdd}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeExp(index)}
                    style={{ backgroundColor: '#ef4444', color: '#fff', padding: '12px 30px', borderRadius: '8px', fontWeight: 700, border: 'none', cursor: 'pointer', fontSize: '15px' }}
                  >
                    {labels.fields.kinh_nghiem.buttonRemove}
                  </button>
                </div>
              </div>
            ))}

            {expFields.length === 0 && (
              <button
                type="button"
                onClick={() => appendExp({ ten_cty: "", vi_tri: "", start_date: "", end_date: "", reason: "" })}
                className={styles.actionButton}
              >
                {labels.fields.kinh_nghiem.buttonAdd}
              </button>
            )}
          </div>
        </div>

        {/* ========================= CV ========================= */}
        <div className={styles.sectionTitle}>
          <h3>{labels.fields.cv.label}</h3>
          <p className={styles.sectionSubtitle}>{labels.fields.cv.subLabel}</p>
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className={styles.actionButton}
              onClick={() => document.getElementById("cv-input")?.click()}
            >
              {cvFile ? cvFile.name : labels.fields.cv.button}
            </button>
            <input
              id="cv-input"
              type="file"
              accept=".pdf,.doc,.docx"
              style={{ display: 'none' }}
              onChange={onCvChange}
            />
            {cvFile && (
              <button type="button" onClick={() => setCvFile(null)} className="text-red-500 hover:bg-red-50 p-2 rounded-full">
                <X size={22} />
              </button>
            )}
          </div>
        </div>

        {/* ========================= SUBMIT ========================= */}
        <div className={styles.submitContainer}>
          <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
            {isSubmitting ? (locale === "vi" ? "ĐANG GỬI HỒ SƠ..." : "SUBMITTING...") : labels.buttonSubmit}
          </button>
        </div>
      </div>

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
                onClick={handleCloseModal}
                type="button"
              >
                <X size={16} />
              </button>

              <div>
                <h3 className={contactStyles.modalTitle}>
                  {submittedStatus === "success"
                    ? (locale === "vi" ? "Ứng tuyển thành công!" : "Well Done!")
                    : (locale === "vi" ? "Ứng tuyển thất bại!" : "Application Failed!")}
                </h3>
                
                <p className={contactStyles.modalDesc}>
                  {submittedStatus === "success"
                    ? (locale === "vi"
                        ? "Cảm ơn bạn đã nộp hồ sơ ứng tuyển vào Viet Thien. Chúng tôi đã tiếp nhận hồ sơ và sẽ phản hồi lại bạn trong thời gian sớm nhất."
                        : "Thank you for applying to Viet Thien. We have received your application and will respond to you as soon as possible.")
                    : (locale === "vi"
                        ? "Đã xảy ra lỗi trong quá trình gửi hồ sơ. Vui lòng kiểm tra lại thông tin và thử lại sau."
                        : "An error occurred during application submission. Please check your information and try again later.")}
                </p>
              </div>

              <div className={contactStyles.modalFooter}>
                <button
                  type="button"
                  className={contactStyles.modalActionBtn}
                  onClick={handleCloseModal}
                >
                  {locale === "vi" ? "Đóng" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}

const labels_fallback = {
  title: "Personal Information",
  subTitle: "Please fill in all fields marked with an asterisk (*)",
  buttonSubmit: "Submit application",
  fields: {
    ten: { label: "Full Name", placeholder: "E.g. Join Hiddleston" },
    gioi_tinh: { label: "Gender", value: ["Male", "Female"] },
    avatar: { label: "Upload Avatar", subLabel: "Upload your picture (optional)", notify: "Please upload files smaller than 5mb" },
    cmnd: { label: "Your ID", placeholder: "Your ID" },
    ngay_sinh: { label: "Date of birth", placeholder: "E.g. 02/04/1999" },
    sdt: { label: "Phone", placeholder: "Your phone number" },
    email: { label: "Email", placeholder: "E.g. info@zengroup.com" },
    thu_nhap: { label: "Desired income", placeholder: "Enter number only (VND)" },
    located_city: { label: "Current residential area", placeholder: "-- Province/City --" },
    located_district: { label: " ", placeholder: "District" },
    expected_city: { label: "Desire to work at", placeholder: "-- Province/City --" },
    expected_district: { label: " ", placeholder: "District" },
    introduced_by: { label: "Referrer (if any)", placeholder: "E.g. Join Hiddleston" },
    introduced_by_department: { label: "Department", placeholder: "Department" },
    labelEducate: "ACADEMIC LEVEL",
    subLabelEducate: "Candidates please fill in the information about the highest education level.",
    truong: { label: "School", placeholder: "School" },
    nganh: { label: "Majors", placeholder: "Majors" },
    bang_cap: {
      label: "Degree", placeholder: "-- Choose a degree --",
      value: ["Master", "University", "College", "Intermediate", "High School", "Middle School"]
    },
    kinh_nghiem: {
      label: "WORK EXPERIENCE",
      subLabel: "Candidates please fill in the information of the nearest 03 workplaces (Optional).",
      ten_cty: { label: "Company name", placeholder: "Company used to work" },
      vi_tri: { label: "Position", placeholder: "Position" },
      start_date: { label: "Start from", placeholder: "E.g. 10/20/2020" },
      end_date: { label: "Until", placeholder: "E.g. 10/20/2021" },
      reason: { label: "Reasons for leaving work", placeholder: "Reason for leaving this job" },
      buttonAdd: "More workplaces",
      buttonRemove: "Delete workplace",
    },
    cv: {
      label: "CV APPLY",
      subLabel: "For more information, candidates can attach their application file (Optional - Word or PDF file, smaller than 5MB)",
      button: "Upload an existing CV",
      notify: "Please upload files smaller than 5mb",
    },
  }
};
