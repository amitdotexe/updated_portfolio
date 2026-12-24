import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Amit Mallick — Full-Stack Developer & DS Student";
const description =
  "Portfolio of Amit Mallick, a full-stack developer and Data Science student at NIT Jalandhar building production web apps with Next.js, Node.js and MongoDB — including WTF (Wow Tasty Food), a live food-ordering app for a real client.";

export const metadata = {
  // TODO: swap OG image for a generated 1200x630 /og-image.jpg (binary upload pending).
  // Set NEXT_PUBLIC_SITE_URL to the deployed domain so Open Graph /
  // Twitter image URLs resolve absolutely in production.
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }
    : {}),
  title: {
    default: title,
    template: "%s | Amit Mallick",
  },
  description,
  keywords: [
    "Amit Mallick",
    "full-stack developer",
    "Next.js",
    "Node.js",
    "MongoDB",
    "NIT Jalandhar",
    "data science",
    "portfolio",
  ],
  authors: [{ name: "Amit Mallick" }],
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/180995939?v=4",
        width: 460,
        height: 460,
        alt: "Amit Mallick — Full-Stack Developer & DS Student at NIT Jalandhar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://avatars.githubusercontent.com/u/180995939?v=4"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Navbar lives here so its position is identical on every page.
            Shell classes match the old Home <main> (the positioning Amit
            liked); pages render only their content below it. */}
        <div className="min-h-screen bg-[#0f0f0f] font-sans selection:bg-gray-700 selection:text-white">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
