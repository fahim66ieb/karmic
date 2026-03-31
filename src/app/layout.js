export const metadata = {
  title: "Meridian — Investment Intelligence",
  description: "Institutional-grade investment research: tech analysis, benchmarking, competitive intelligence, and financial modeling.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, height: "100dvh", overflow: "hidden" }}>{children}</body>
    </html>
  );
}
