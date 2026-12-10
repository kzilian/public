import type { Metadata } from "next";
import TopBar from "@/components/portfolio/TopBar";
import { site } from "@/content/site";
import { publicPath, SITE_ORIGIN } from "@/lib/paths";
import "@/styles/portfolio/globals.css";
import bars from "@/styles/portfolio/bars.module.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: site.name, template: `%s - ${site.name}` },
  description: site.description,
  icons: publicPath("icon.svg"),
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TopBar />
        {children}
        <footer className={bars.bottom}>{site.footer}</footer>
      </body>
    </html>
  );
}
