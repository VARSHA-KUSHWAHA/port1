
import "./globals.css";

export const metadata = {
  title: "Varsha Portfolio",
  description: "Welcome to Varsha's portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
