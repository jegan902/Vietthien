export type SEOImage = {
  src: string;
  size?: "x" | "s" | "m" | "l" | "2K" | "xl";
  alt?: string;
};

export type DefaultSEOProps = {
  title?: string | "Pure White";
  description?: string | "Tã bỉm";
  type?: string | "website";
  images?: SEOImage[];
  siteName?: string | "Pure White";
  locale?: string | "vi";
};
