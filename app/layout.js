import "./globals.css";

export const metadata = {
  title: "DriveU Reserve",
  description: "DriveU Reserve",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}