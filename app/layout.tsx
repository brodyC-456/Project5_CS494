import type { Metadata } from "next";
import { ThemeContextProvider } from "@/context/themeContext";
import { ProfileContextProvider } from "@/context/profileContext";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Route Creator!",
  description: "Project 5 for CS494",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      
        <body>
          <AppRouterCacheProvider>
            <ProfileContextProvider>
              <ThemeContextProvider>
                {children}
              </ThemeContextProvider>
            </ProfileContextProvider>
          </AppRouterCacheProvider>
        </body>
      
    </html>
  );
}
