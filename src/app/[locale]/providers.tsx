"use client";

import ReactQueryProvider from "@/setup/react-query";
import { ToastProvider } from "@/context/ToastProvider";

import { LocaleProvider } from "@/setup/locale-provider/index";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <LocaleProvider>
        <ToastProvider>{children}</ToastProvider>
      </LocaleProvider>
    </ReactQueryProvider>
  );
}
