// import imgDefault from "public/logo.png";

type ImageSize = "x" | "s" | "m" | "l" | "2k" | "xl";

interface AppendImageParams {
  src?: string | null;
  size?: ImageSize;
}

export default function appendImageUrlFromAPI({
  src,
  size,
}: AppendImageParams): string {
  const IMAGE_SIZES: ImageSize[] = ["x", "s", "m", "l", "2k", "xl"];
  let _src = src ?? "";

  if (!src) return ""; // Trả về chuỗi rỗng để component tự dùng fallback

  if (size && !IMAGE_SIZES.includes(size)) {
    alert(`size: ${size} provided is invalid`);
  }

  if (src && !src.toLowerCase().startsWith("http")) {
    const serverUrl = process.env.server_url_report || "https://api.flexzen.app";
    const publicToken = process.env.public_token || "flex.public.token";
    const trustkey = process.env.trustkey || "APP.FKJSHHHH908KJF";

    let baseUrl = serverUrl;
    if (baseUrl && !baseUrl.endsWith("/") && src && !src.startsWith("/")) {
      baseUrl += "/";
    }

    if (src.includes("access_token")) {
      _src = `${baseUrl}${src}`;
    } else {
      const separator = src.includes("?") ? "&" : "?";
      _src = `${baseUrl}${src}${separator}access_token=${publicToken}&trustkey=${trustkey}${
        size ? `&size=${size}` : ""
      }`;
    }
  }

  return _src;
}
