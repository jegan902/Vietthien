"use client";

import React from "react";
import styles from "./titleCus.module.css";

interface TitleCusProps {
  children: React.ReactNode;
  margin?: string;
  color?: string;
  align?: "center" | "left" | "right";
  size?: number | string;
}

const TitleCus: React.FC<TitleCusProps> = ({
  children,
  margin,
  color,
  align = "center",
  size = "2rem",
}) => {
  return (
    <div
      className={styles.wrapper}
      style={{
        margin: margin || "70px 0 20px",
        textAlign: align,
      }}
    >
      <h2
        className={styles.title}
        style={{
          color: color || "inherit",
          fontSize: typeof size === "number" ? `${size}px` : size,
          width: "100%",
        }}
      >
        {children}
      </h2>
    </div>
  );
};

export default TitleCus;
