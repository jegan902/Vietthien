"use client";

import React from "react";
import Image from "next/image";
import sanitizeDOMData from "@/utils/sanitizeDOMData";
import styles from "../recruitment.module.css";
import clsx from "clsx";
import { motion } from "framer-motion";

interface HRTermProps {
  src: string;
  title: string;
  label: string;
  index: number;
}

export default function HRTerm({ src, title, label, index }: HRTermProps) {
  // Logic to handle internal vs external images from original code
  let link = src || null;
  if (link != null) {
    if (link && link.indexOf("http") < 0) {
      link = `${process.env.server_url_report}${link}?access_token=${process.env.public_token}&trustkey=${process.env.trustkey}`;
    }
  }

  const isEven = index % 2 === 0;

  return (
    <motion.div
      className={clsx(styles.policyItem, !isEven && styles.policyItemReverse)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className={styles.policyImg}>
        <motion.img
          src={link || "/images/placeholder-image.jpeg"}
          alt={title}
          loading="lazy"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <div className={styles.policyContent}>
        <motion.h2
          className={styles.policyTitle}
          initial={{ opacity: 0, x: !isEven ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {title}
        </motion.h2>
        <motion.div
          className={styles.policyDescription}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {sanitizeDOMData(label || "")}
        </motion.div>
      </div>
    </motion.div>
  );
}
