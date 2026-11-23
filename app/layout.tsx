import type { Metadata } from "next";
import { ThemeContextProvider } from "@/context/themeContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Route Creator!",
  description: "Project 5 for CS494",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      
        <body>
          <ThemeContextProvider>
            {children}
          </ThemeContextProvider>
        </body>
      
    </html>
  );
}
