import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
});

const title = "Muhammad Arya Fikriansyah | Software Engineer";
const description =
  "Software engineer at Medco E&P Indonesia working on .NET, legacy migration, and LLM document extraction. Co-author of seven papers on deep neural network reliability and applied machine learning.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aryafikriii.github.io"),
  title,
  description,
  authors: [{ name: "Muhammad Arya Fikriansyah" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title,
    description,
  },
};

// Runs before paint so a saved or system dark preference never flashes light.
const themeScript = `try {
  var t = localStorage.getItem('theme');
  if (t === 'dark' || (!t && matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }
} catch (e) {}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${plex.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
