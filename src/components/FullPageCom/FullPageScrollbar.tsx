"use client";
import React, { useState, useEffect, useRef } from "react";
import { useFullPageContext } from "@/context/FullPageContext";

export default function FullPageScrollbar() {
  const { activeIndex, scrollToSection, sectionsCount, isFullPage } = useFullPageContext();
  const [isDragging, setIsDragging] = useState(false);
  const scrollbarRef = useRef<HTMLDivElement>(null);

  if (!isFullPage) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleScroll(e.clientY);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      handleScroll(e.clientY);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleScroll = (clientY: number) => {
    if (scrollbarRef.current) {
      const rect = scrollbarRef.current.getBoundingClientRect();
      const relativeY = clientY - rect.top;
      const percentage = Math.max(0, Math.min(1, relativeY / rect.height));
      const targetIndex = Math.round(percentage * (sectionsCount - 1));
      scrollToSection(targetIndex);
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const thumbHeight = 100 / sectionsCount;
  const thumbTop = (activeIndex / sectionsCount) * 100;

  return (
    <div
      ref={scrollbarRef}
      onMouseDown={handleMouseDown}
      style={{
        position: "fixed",
        right: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        width: "6px",
        height: "200px",
        backgroundColor: "rgba(0, 0, 0, 0.1)",
        borderRadius: "10px",
        zIndex: 9999,
        cursor: "pointer",
        transition: "width 0.2s ease",
      }}
      className="hover:w-2"
    >
      <div
        style={{
          position: "absolute",
          top: `${thumbTop}%`,
          left: 0,
          width: "100%",
          height: `${thumbHeight}%`,
          backgroundColor: "#1a4d33", // Màu xanh thương hiệu
          borderRadius: "10px",
          transition: isDragging ? "none" : "top 0.3s ease",
        }}
      />
    </div>
  );
}
