import Footer from "../../components/layouts/Footer";
import Navbar from "../../components/layouts/Navbar";

export default function StorefrontLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 p-4">{children}</main>
      <Footer />
    </div>
  );
}
