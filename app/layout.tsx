import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "4_coders — Level up your code",
  description: "A learning space built for developers. Learn, build, and grow with 4_coders.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}