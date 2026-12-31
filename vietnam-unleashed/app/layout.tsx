import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Vietnam Unleashed — The friends trip planner", description: "Build your Vietnam adventure, day by day." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
