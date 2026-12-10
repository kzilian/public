import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/elbturm/Header";
import NewsTicker from "@/components/elbturm/NewsTicker";
import PopupProvider from "@/components/elbturm/PopupProvider";
import { getImage } from "@/lib/images";
import { mediaPath, SITE_ORIGIN } from "@/lib/paths";
import "@/styles/elbturm/globals.css";

const liberationSans = localFont({
  src: [
    { path: "../../fonts/liberation-sans-regular.woff2", weight: "400" },
    { path: "../../fonts/liberation-sans-bold.woff2", weight: "700" },
  ],
  fallback: ["Arial", "sans-serif"],
});

const title = "Elbturm";
const description = "A diploma project on the Elbtower in Hamburg by Lida Freudenreich and Kaspar Zilian";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title,
  description,
  icons: mediaPath("elbturm", "favicon.ico"),
  openGraph: { title, description, type: "article", images: getImage("elbturm", "tower").small },
};

export default function ElbturmLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={liberationSans.className}>
      <body>
        <PopupProvider>
          <Header />
          {children}
          <NewsTicker />
        </PopupProvider>
      </body>
    </html>
  );
}
