import Navbar from "./components/shared/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f5f6ef] font-sans text-[#151817]">
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight text-[#151817] sm:text-5xl">
          Welcome to resell<span className="text-[#146b35]">.</span>hub
        </h1>
        <p className="mt-4 max-w-xl text-lg text-[#4a4f48]">
          Discover quality pre-loved products or start selling your own items in minutes.
        </p>
      </main>
    </div>
  );
}
