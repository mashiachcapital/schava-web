import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SCHAVA",
  description: "schava.org",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
