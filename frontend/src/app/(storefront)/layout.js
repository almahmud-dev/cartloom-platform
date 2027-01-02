import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";

export const dynamic = "force-dynamic";

export default function StorefrontLayout({ children }) {
  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main className="container-page flex-1 py-6">{children}</main>
      <Footer />
    </div>
  );
}
