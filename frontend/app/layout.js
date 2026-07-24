import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "CMS Project",
  description: "Content Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}