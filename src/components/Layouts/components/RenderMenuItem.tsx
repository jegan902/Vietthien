import Link from "next/link";
import { MenuItem } from "./menuConfig";


type Props = {
  item: MenuItem;
  dictionary: any;
};

export function RenderMenuItem({ item, dictionary }: Props) {
  const label = item.labelKey
    .split(".")
    .reduce((acc, key) => acc?.[key], dictionary);

  return (
    <div className="relative group">
      <Link
        href={item.href}
        className="px-4 py-2 text-white font-medium hover:text-primary"
      >
        {label}
      </Link>

      {item.children && (
        <div className="absolute top-full mt-3 w-64 rounded-xl bg-white shadow-xl opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all">
          {item.children.map((child) => {
            const childLabel = child.labelKey
              .split(".")
              .reduce((acc, key) => acc?.[key], dictionary);

            return (
              <Link
                key={child.href}
                href={child.href}
                className="block px-5 py-3 text-gray-700 hover:bg-gray-100"
              >
                {childLabel}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
