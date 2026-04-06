import Header from "@/components/common/Header";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <section id="hero" className="py-32 lg:py-20 h-screen">
        <div className="container flex flex-col items-center justify-center">
          <h1 className="text-9xl font-semibold mt-16 text-center">404</h1>
          <p className="leading-relaxed text-center mt-4">
            Sorry, the page you are looking for could not be found
          </p>
          <Link
            href="/"
            className="px-6 py-3 text-base bg-primary text-white rounded-lg hover:bg-blue-600 transition-all duration-300 ease-out text-center font-medium mt-8"
          >
            Back To Homepage
          </Link>
        </div>
      </section>
    </>
  );
}
