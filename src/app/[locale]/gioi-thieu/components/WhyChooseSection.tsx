"use client";

import React from "react";
import Image from "next/image";
import styles from "../about.module.css";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import { stripHTML, sanitizeHTMLKeepStyleWithFont } from "@/utils/stripHTML";

export default function WhyChooseSection({ chonVietThien }: { chonVietThien: any[] }) {
  if (!chonVietThien || chonVietThien.length < 2) return null;

  return (
    <section className="pt-24 pb-72 bg-transparent relative z-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className={styles.simpleHeader}>
          <div className={styles.simpleLine} />
          <h2 className={styles.simpleTitle}>
            {stripHTML(chonVietThien[1]?.title)}
          </h2>
          <div className={styles.simpleLine} />
        </div>

        {/* Grid */}
        <div className={styles.whyChooseGrid}>
          {[2, 3, 4].map((index) => {
            const item = chonVietThien[index];
            if (!item) return null;

            return (
              <div key={index} className={`${styles.whyChooseCard} ${styles[`whyChooseCard_${index - 2}`]}`}>
                <h3>{stripHTML(item.title)}</h3>
                
                <div 
                  className={styles.whyChooseContent}
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHTMLKeepStyleWithFont(item.content),
                  }}
                />

                <div className={styles.whyChooseImg}>
                  <Image
                    src={appendImageUrlFromAPI({ src: item.picture })}
                    alt={item.title}
                    width={300}
                    height={300}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
