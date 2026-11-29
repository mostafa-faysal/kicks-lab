import "./globals.css";
import QueryProvider from "@/components/providers/QueryProvider";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

export const metadata = {
  title: "Kicks Lab | Concept demo by Devix",
  description: "Fictional sneaker store. A Next.js concept demo with a working products and orders API.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="kicks">
      <body className="bg-base-100 text-base-content">
        <QueryProvider>
          <AnnouncementBar /><Header /><main>{children}</main><Footer /><CartDrawer />
        </QueryProvider>
      </body>
    </html>
  );
}
