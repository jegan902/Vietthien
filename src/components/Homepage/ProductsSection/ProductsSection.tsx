"use client";

import { useRouter } from "next/navigation";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import useWindowSize from "@/hooks/useWindowSize";
import styles from "./productsSection.module.css";

export default function ProductsSection({
  data,
  locale,
}: {
  data: any;
  locale: string;
}) {
  const router = useRouter();
  const { isDesktop } = useWindowSize();
  const items = data?.add_on_data_2 || [];
  const title = "Sản phẩm nổi bật"; // Map from CMS if available
  if (!items || items.length < 5) return null; // Adjusted to 5 as per CMS screenshot

  return (
    <section className={styles.section}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem" }}>
        <div className={styles.divider}>
          <div className={styles.dividerLabel}>
            <h1
              className={styles.titleMain}
              style={{
                fontSize: isDesktop ? "36px" : "24px",
              }}
            >
              {title}
            </h1>
          </div>
        </div>
      </div>

      <div className={isDesktop ? styles.gridContainer : styles.mobileContainer}>
        {/* 4 hình đầu */}
        {items.slice(0, 4).map((item: any) => (
          <div
            key={item.id}
            onClick={() => router.push(item.link || "#")}
            className={`${styles.itemBox} ${!isDesktop ? styles.itemBoxMobile : ""}`}
          >
            <div
              className={styles.inner}
              style={{
                backgroundImage: `url(${appendImageUrlFromAPI({
                  src: item.image,
                })})`,
              }}
            >
              <div className={styles.overlay} />
              <div className={styles.contentBox}>
                <div
                  className={styles.title}
                  style={{
                    fontSize: isDesktop ? "26px" : "20px",
                  }}
                >
                  {item.title}
                </div>
                <div
                  className={styles.desc}
                  style={{
                    fontSize: isDesktop ? "16px" : "14px",
                    opacity: isDesktop ? 0 : 1,
                    transform: isDesktop ? "translateY(40px)" : "translateY(0)",
                  }}
                  dangerouslySetInnerHTML={{ __html: item.desc }}
                />
                <div
                  className={styles.viewMore}
                  style={{
                    fontSize: isDesktop ? "14px" : "13px",
                    opacity: isDesktop ? 0 : 1,
                    transform: isDesktop ? "translateY(40px)" : "translateY(0)",
                  }}
                >
                  xem thêm →
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Item thứ 5 */}
        <div
          onClick={() => router.push(items[4].link || "#")}
          className={`${styles.itemBox} ${isDesktop ? styles.item5 : styles.item5Mobile}`}
          style={{
            borderRadius: isDesktop ? "0" : "16px",
          }}
        >
          <div
            className={styles.inner}
            style={{
              backgroundImage: `url(${appendImageUrlFromAPI({
                src: items[4].image,
              })})`,
            }}
          >
            <div className={styles.overlay} />
            <div className={styles.contentBox}>
              <div
                className={styles.title}
                style={{
                  fontSize: isDesktop ? "26px" : "20px",
                }}
              >
                {items[4].title}
              </div>
              <div
                className={styles.desc}
                style={{
                  fontSize: isDesktop ? "16px" : "14px",
                  opacity: isDesktop ? 0 : 1,
                  transform: isDesktop ? "translateY(40px)" : "translateY(0)",
                }}
                dangerouslySetInnerHTML={{ __html: items[4].desc }}
              />
              <div
                className={styles.viewMore}
                style={{
                  fontSize: isDesktop ? "14px" : "13px",
                  opacity: isDesktop ? 0 : 1,
                  transform: isDesktop ? "translateY(40px)" : "translateY(0)",
                }}
              >
                xem thêm →
              </div>
            </div>
          </div>
        </div>

        {/* Hình tròn trung tâm */}
        {items[5] && (
          <>
            {isDesktop && <div className={styles.centerCircleOuter} />}
            <div
              className={`${styles.centerCircleInner} ${!isDesktop ? styles.centerCircleMobile : ""}`}
              style={{
                backgroundImage: `url(${appendImageUrlFromAPI({
                  src: items[5].image,
                })})`,
              }}
              onClick={() => items[5].link && router.push(items[5].link)}
            >
              <div className={styles.overlay} />
              <div className={styles.contentBox}>
                <div
                  className={styles.title}
                  style={{
                    fontSize: isDesktop ? "28px" : "20px",
                  }}
                >
                  {items[5].title}
                </div>
                <div
                  className={styles.desc}
                  style={{
                    fontSize: isDesktop ? "16px" : "14px",
                    opacity: isDesktop ? 0 : 1,
                    transform: isDesktop ? "translateY(40px)" : "translateY(0)",
                    maxWidth: "60%",
                  }}
                  dangerouslySetInnerHTML={{ __html: items[5].desc }}
                />
                <div
                  className={styles.viewMore}
                  style={{
                    fontSize: isDesktop ? "14px" : "13px",
                    opacity: isDesktop ? 0 : 1,
                    transform: isDesktop ? "translateY(40px)" : "translateY(0)",
                  }}
                >
                  xem thêm →
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
