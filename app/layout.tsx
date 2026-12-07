import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import CursorGlow from "./components/CursorGlow";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-prompt",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Class Project Board",
  description: "พื้นที่ส่งงานและตรวจงาน แยกส่วนนักศึกษาและอาจารย์",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={prompt.variable}>
        <CursorGlow />
        <Navbar />
        {children}
      </body>
    </html>
  );
}