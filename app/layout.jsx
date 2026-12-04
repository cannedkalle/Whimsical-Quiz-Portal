import "./globals.css";
import { APP_NAMES } from "../lib/apps";
import { SITE_NAME } from "../lib/names";
import RegisterServiceWorker from "./components/RegisterServiceWorker";

const description = `A polished lab for family-friendly quiz and play apps including ${APP_NAMES.tangoCards}, ${APP_NAMES.marbleBattles}, ${APP_NAMES.nameQuest}, and ${APP_NAMES.animalOutsider}.`;

export const metadata = {
  metadataBase: new URL("https://cannedkallequiz.vercel.app"),
  title: SITE_NAME,
  icons: {
    icon: "/design-system/brand.svg",
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  description,
  openGraph: {
    title: SITE_NAME,
    description,
    url: "https://cannedkallequiz.vercel.app/",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description,
    images: ["/og.png"],
  },
};

export const viewport = {
  themeColor: "#276044",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <RegisterServiceWorker />
        {children}
      </body>
    </html>
  );
}
