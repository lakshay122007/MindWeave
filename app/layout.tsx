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

// Runs before the page is drawn, so a dark-mode visitor never sees a light flash.
const themeScript = `try{document.body.dataset.theme=localStorage.getItem("mindweave-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body data-mode="student" data-theme="light" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
