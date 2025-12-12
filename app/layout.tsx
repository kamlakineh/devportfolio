import "./globals.css";
import React from "react";

export const metadata = {
  title: "Kamlakineh Adika — Portfolio",
  description: "Full Stack Developer portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );
}
