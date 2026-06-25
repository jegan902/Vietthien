"use client";

import React, { useEffect } from "react";
import styles from "../recruitment.module.css";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
}

export default function ApplyModal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Prevent other wheel handlers (e.g. FullPageScroll) from stealing scroll
  useEffect(() => {
    if (!isOpen) return;

    const stopWheel = (e: WheelEvent) => {
      e.stopImmediatePropagation();
    };

    window.addEventListener("wheel", stopWheel, { capture: true });

    return () => {
      window.removeEventListener("wheel", stopWheel, { capture: true } as any);
    };
  }, [isOpen]);

  // ESC close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
    }

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.modalOverlay}
      onWheel={(e) => e.stopPropagation()}
    >
      {/* Backdrop */}
      <div
        className={styles.modalBackdrop}
        onClick={onClose}
      />

      {/* Modal */}
      <div className={styles.modalContent}>
        {/* Header */}
        <div className={styles.modalHeader}>
          <div className="flex-1">
            {title}
          </div>

          <button
            className={styles.closeBtn}
            onClick={onClose}
            type="button"
          //aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        {/* Body scroll */}
        <div className={styles.modalBody}>
          {children}
        </div>
      </div>
    </div>
  );
}
