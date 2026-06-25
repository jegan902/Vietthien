"use client";

import React from "react";
import styles from "./quantityChange.module.css";
import { Minus, Plus } from "lucide-react";

interface QuantityChangeProps {
  value: number;
  onChange: (val: number) => void;
  max?: number;
}

export default function QuantityChange({
  value,
  onChange,
  max = 99,
}: QuantityChangeProps) {
  const handleMinus = () => {
    if (value > 1) onChange(value - 1);
  };

  const handlePlus = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className={styles.wrapper}>
      <button
        className={styles.btn}
        onClick={handleMinus}
        disabled={value <= 1}
      >
        <Minus size={16} />
      </button>
      <input
        type="number"
        className={styles.input}
        value={value}
        onChange={(e) => {
          const val = parseInt(e.target.value);
          if (!isNaN(val) && val >= 1 && val <= max) {
            onChange(val);
          }
        }}
      />
      <button
        className={styles.btn}
        onClick={handlePlus}
        disabled={value >= max}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
