import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zhero | Intelligent Equipment Maintenance",
  description: "Evidence-informed intelligence and maintenance workflows for medical equipment teams.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
