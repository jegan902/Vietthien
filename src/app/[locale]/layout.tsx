// src/app/[locale]/layout.tsx
import Providers from "./providers";
import { ToastContainer } from "react-toastify";
import Footer from "@/components/Layouts/Footer";
import { HeaderProvider } from "@/context/HeaderLayoutContext";
import HeaderWrapper from "./HeaderWrapper";
import type { Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <HeaderProvider>
        <HeaderWrapper />

        <main
          style={{ width: "100%", minHeight: "100vh", overflowX: "hidden" }}
        >
          {children}
        </main>

        <Footer />
      </HeaderProvider>

      <ToastContainer position="top-center" />
    </Providers>
  );
}
