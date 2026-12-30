import type { Metadata } from "next";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import Header from "@/components/Header";
import { StoreProvider } from "@/components/store";

export const metadata: Metadata = {
  title: "MindWeave",
  description: "Search any psychology topic and start learning, with no background needed.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body data-mode="student">
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <footer>
            <div className="wrap">
              <p>Early prototype. The explanations are short starters that no psychologist has reviewed yet. They are for learning, not for diagnosing yourself or anyone else.</p>
            </div>
          </footer>
        </StoreProvider>
      </body>
    </html>
  );
}
