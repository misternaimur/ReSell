import Navbar from "@/components/Site/Navbar";
import Footer from "@/components/Site/Footer";

export default function RootLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col bg-surface font-sans text-on-surface">
        {children}
      </div>
      <Footer />
    </>
  );
}
