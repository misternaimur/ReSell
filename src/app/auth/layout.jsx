import Navbar from "@/components/Site/Navbar";
import Footer from "@/components/Site/Footer";

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />
      <div className="flex-grow">{children}</div>
      <Footer />
    </div>
  );
}
