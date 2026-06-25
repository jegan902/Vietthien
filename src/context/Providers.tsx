// src/app/providers.tsx
"use client";

import ReactQueryProvider from "@/setup/react-query";
import dynamic from "next/dynamic";

const SmoothScrollProvider = dynamic(
  () => import("@/components/Layouts/SmoothScrollProvider"),
  { ssr: false }
);

import { LocaleProvider } from "@/setup/locale-provider/index";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <LocaleProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </LocaleProvider>
    </ReactQueryProvider>
  );
}
