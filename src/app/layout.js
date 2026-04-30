import "./globals.css";
import GlobalFooter from "./components/GlobalFooter";
import PageTransition from "./components/PageTransition";

export const metadata = {
  title: "Project Pegasus — Automotive Intelligence",
  description: "Confidential: Project Pegasus Chief Architect Mode",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#000", color: "#fff", fontFamily: "'Courier New', monospace" }}>
        <PageTransition>{children}</PageTransition>
        <GlobalFooter />
      </body>
    </html>
  );
}
