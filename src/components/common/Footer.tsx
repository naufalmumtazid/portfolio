import Link from "next/link";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaLinkedinIn, FaThreads } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="footer relative bg-zinc-700/60 rounded-2xl border border-zinc-400"
    >
      <div className="p-10 z-10">
        <h4 className="text-2xl font-semibold">Let's Work Together</h4>
        <p className="text-base leading-relaxed mt-2 w-full md:w-[70%] lg:w-[70%]">
          I’m available for web engineering projects — building scalable,
          efficient, and modern applications.
        </p>
        <hr className="border border-slate-300 my-8" />
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-all duration-300 ease-out w-full md:w-auto text-center font-medium"
          >
            Hire Me
          </Link>
          <div className="flex flex-wrap items-center gap-6 md:gap-4 w-full md:w-auto mt-6 md:mt-0">
            <a
              href="https://www.linkedin.com/in/naufalmumtazid/"
              className="w-14 h-14 p-4  hover:rotate-12 hover:scale-110 bg-white hover:bg-blue-500 text-black hover:text-white flex items-center justify-center rounded-full text-4xl transition-all duration-300 ease-out"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://www.instagram.com/naufalmumtazid/"
              className="w-14 h-14 p-4  hover:rotate-12 hover:scale-110 bg-white hover:bg-pink-500 text-black hover:text-white flex items-center justify-center rounded-full text-4xl transition-all duration-300 ease-out"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.threads.com/@naufalmumtazid"
              className="w-14 h-14 p-4  hover:rotate-12 hover:scale-110 bg-white hover:bg-slate-900 text-black hover:text-white flex items-center justify-center rounded-full text-4xl transition-all duration-300 ease-out"
            >
              <FaThreads />
            </a>
            <a
              href="https://www.youtube.com/@naufalmumtazid"
              className="w-14 h-14 p-4  hover:rotate-12 hover:scale-110 bg-white hover:bg-red-500 text-black hover:text-white flex items-center justify-center rounded-full text-4xl transition-all duration-300 ease-out"
            >
              <FaYoutube />
            </a>
            <a
              href="https://www.youtube.com/@naufalmumtazid"
              className="w-14 h-14 p-4  hover:rotate-12 hover:scale-110 bg-white hover:bg-slate-900 text-black hover:text-white flex items-center justify-center rounded-full text-4xl transition-all duration-300 ease-out"
            >
              <FaTiktok />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
