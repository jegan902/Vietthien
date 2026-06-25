import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import classes from "../header.module.css";

export default function MobileMenuItem({
  item,
  trans,
  onClose,
}: {
  item: any;
  trans: any;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);
  const params = useParams();
  const locale = (params?.locale as string) || "vi";

  if (!item.children) {
    return (
      <Link 
        href={`/${locale}${item.href}`} 
        scroll={false} 
        className={classes.mobileMenuTitle}
        onClick={onClose}
      >
        {item.label(trans)}
      </Link>
    );
  }

  return (
    <div className={classes.mobileMenuItem}>
      <div
        className={classes.mobileMenuTitle}
        onClick={() => setOpen((prev) => !prev)}
      >
        {item.label(trans)}
        <span className={`${classes.arrow} ${open ? "open" : ""}`}>▼</span>
      </div>
      <div className={`${classes.mobileSubMenu} ${open ? classes.open : ""}`}>
        {item.children.map((child: any) => (
          <Link
            key={child.href}
            href={`/${locale}${child.href}`}
            className={classes.mobileSubMenuItem}
            scroll={false}
            onClick={onClose}
          >
            {child.label(trans)}
          </Link>
        ))}
      </div>
    </div>
  );
}
