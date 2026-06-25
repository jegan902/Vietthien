// menuConfig.ts
export type MenuItem = {
  labelKey: string;
  href: string;
  children?: MenuItem[];
};

export const MENU: MenuItem[] = [
  { labelKey: "menu.about.title", href: "/gioi-thieu" },
  {
    labelKey: "menu.products.title",
    href: "/san-pham",
    children: [
      { labelKey: "menu.products.tea", href: "/san-pham/tra" },
      { labelKey: "menu.products.coffee", href: "/san-pham/ca-phe" },
    ],
  },
];
