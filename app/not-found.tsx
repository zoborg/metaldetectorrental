import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center py-24 text-center">
        <h1 className="mb-4">Page not found</h1>
        <p className="mb-8 max-w-md text-earth-700/70">
          The page you&apos;re looking for doesn&apos;t exist. It might have
          been moved, or you may have mistyped the address.
        </p>
        <Link
          href="/"
          className="rounded-md bg-bush-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-bush-700"
        >
          Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}
