"use client";

import React from "react";
import styles from "./additionalInfo.module.css";
import { Truck, RotateCcw, ShieldCheck, CreditCard, Headphones } from "lucide-react";

export default function AdditionalInfo() {
  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <div className={styles.icon}>
          <Truck size={20} />
        </div>
        <div className={styles.content}>
          <div className={styles.label}>Giao hàng nhanh chóng</div>
          <div className={styles.desc}>Miễn phí vận chuyển cho đơn hàng từ 500.000đ</div>
        </div>
      </div>

      <div className={styles.item}>
        <div className={styles.icon}>
          <RotateCcw size={20} />
        </div>
        <div className={styles.content}>
          <div className={styles.label}>Đổi trả dễ dàng</div>
          <div className={styles.desc}>Trong vòng 7 ngày nếu có lỗi từ nhà sản xuất</div>
        </div>
      </div>

      <div className={styles.item}>
        <div className={styles.icon}>
          <ShieldCheck size={20} />
        </div>
        <div className={styles.content}>
          <div className={styles.label}>Bảo mật thanh toán</div>
          <div className={styles.desc}>Nhiều phương thức thanh toán an toàn, tiện lợi</div>
        </div>
      </div>

      <div className={styles.item}>
        <div className={styles.icon}>
          <Headphones size={20} />
        </div>
        <div className={styles.content}>
          <div className={styles.label}>Hỗ trợ 24/7</div>
          <div className={styles.desc}>Hotline hỗ trợ khách hàng: 1900 3258</div>
        </div>
      </div>
    </div>
  );
}
