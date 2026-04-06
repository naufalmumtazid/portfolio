"use client";

import { IoGrid, IoBag, IoCall } from "react-icons/io5";
import { FaBox } from "react-icons/fa6";
import { TbCertificate } from "react-icons/tb";
import useActiveSection from "@/hooks/useActiveSection";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const activeSection = useActiveSection([
    "hero",
    "experiences",
    "projects",
    "certificates",
    "contact",
  ]);

  const linkClass = (id: string) =>
    `w-full h-full rounded-full p-3 block transition-colors duration-300 ease-in-out ${
      activeSection === id
        ? "bg-white text-black"
        : "text-white hover:text-black bg-transparent hover:bg-white"
    }`;

  return (
    <nav
      className={`${pathname.startsWith("/admin") ? "hidden" : ""} fixed right-6 lg:right-auto bottom-6 lg:bottom-auto left-6 lg:left-6 top-auto lg:top-1/2 lg:-translate-y-1/2 z-999`}
    >
      <div className="bg-zinc-700/60 backdrop-blur-md rounded-full text-2xl border border-zinc-400 p-2">
        <ul className="flex flex-row lg:flex-col justify-center items-center gap-2">
          <li>
            <a href="#hero" className={linkClass("hero")}>
              <IoGrid />
            </a>
          </li>
          <li>
            <a href="#experiences" className={linkClass("experiences")}>
              <IoBag />
            </a>
          </li>
          <li>
            <a href="#projects" className={linkClass("projects")}>
              <FaBox />
            </a>
          </li>
          <li>
            <a href="#certificates" className={linkClass("certificates")}>
              <TbCertificate />
            </a>
          </li>
          <li>
            <a href="#contact" className={linkClass("contact")}>
              <IoCall />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
