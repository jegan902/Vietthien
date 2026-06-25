"use client";

import React, { useState } from "react";
import Link from "next/link";
import classes from "../header.module.css";

interface MenuChild {
  label: (t: any) => string;
  href: string;
}

interface MenuItem {
  label: (t: any) => string;
  href: string;
  children?: MenuChild[];
}

interface Props {
  item: MenuItem;
  trans: any;
}

export default function MobileMenuItem({ item, trans }: Props) {
  const [open, setOpen] = useState<boolean>(false);

  // Case item không có submenu
  if (!item.children) {
    return (
      <Link href={item.href} scroll={false} className={classes.mobileMenuTitle}>
        {item.label(trans)}
      </Link>
    );
  }

  // Case có submenu
  return (
    <div className={classes.mobileMenuItem}>
      <div
        className={classes.mobileMenuTitle}
        onClick={() => setOpen((prev) => !prev)}
      >
        {item.label(trans)}
        <span className={`${classes.arrow} ${open ? classes.open : ""}`}>
          ▼
        </span>
      </div>

      <div className={`${classes.mobileSubMenu} ${open ? classes.open : ""}`}>
        {item.children.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            scroll={false}
            className={classes.mobileSubMenuItem}
          >
            {child.label(trans)}
          </Link>
        ))}
      </div>
    </div>
  );
}
