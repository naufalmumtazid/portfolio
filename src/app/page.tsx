import Image from "next/image";
import mumtazImg from "./assets/mumtaz.jpeg";
import Techstack from "../components/common/Techstack";
import Footer from "@/components/common/Footer";
import ProjectSection from "@/components/sections/ProjectSection";
import "@/lib/styles/home.css";
import { readData } from "@/lib/jsonDatabase";

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

export default async function Home() {
  const { experiences, projects } = await readData();

  return (
    <div>
      <section id="hero" className="py-32 lg:py-40 h-screen">
        <div className="container">
          <div className="relative w-full">
            <Image
              src={mumtazImg}
              alt="profile image"
              width={100}
              height={100}
              quality={70}
              className="w-full max-w-40 m-auto rounded-full border-2 border-white"
            />
            <div className="bg-zinc-700/60 backdrop-blur-md rounded-full border border-zinc-400 p-3 inline-block whitespace-nowrap absolute left-1/2 -translate-x-1/2 -bottom-6 animate-pulse">
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 bg-sky-600 rounded-full"></div>
                <h4 className="text-base">Available for Hire</h4>
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-semibold mt-16 text-center leading-16">
            Hi, I'm Naufal Mumtaz
          </h1>
          <h2 className="mt-4 md:mt-8 lg:mt-4 text-xl md:text-3xl font-medium text-center">
            a{" "}
            <span className="relative before:content-[''] before:block before:absolute before:w-[90%] before:h-6 md:before:h-8 before:top-5 md:before:top-7 lg:before:top-6 before:left-1/2 before:-translate-x-1/2 before:bottom-0 before:bg-linear-to-r before:from-sky-600 before:to-sky-400 before:-z-10 before:skew-4">
              Fullstack Web Engineer
            </span>
          </h2>

          <div className="grid items-center grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-zinc-700/60 rounded-full border border-zinc-400 text-center p-4">
              <p>4+ Years</p>
            </div>
            <div className="bg-zinc-700/60 rounded-full border border-zinc-400 text-center p-4">
              <p>Tech Entusiast</p>
            </div>
            <div className="bg-zinc-700/60 rounded-full border border-zinc-400 text-center p-4">
              <p>Content Creator</p>
            </div>
          </div>
        </div>
      </section>
      
      <section id="about" className="py-20 border-t border-t-zinc-700">
        <div className="container">
          <h3 className="text-2xl font-medium">About Me</h3>
          <p className="leading-relaxed mt-8">
            I’m a Fullstack Web Engineer with over 4 years of experience
            designing and building scalable, reliable, and high-performance web
            systems.
          </p>
          <p className="leading-relaxed mt-4">
            Passionate about system architecture and continuous learning, I’m
            always exploring new technologies and best practices to build
            better, faster, and more scalable web experiences.
          </p>
        </div>
      </section>
      
      <section id="techstack" className="py-20 border-t border-t-zinc-700">
        <div className="container">
          <h3 className="text-2xl font-medium">My Techstack</h3>
          <div className="mt-8">
            <Techstack />
          </div>
        </div>
      </section>
      
      <section
        id="experiences"
        className="pt-20 pb-40 border-t border-t-zinc-700"
      >
        <div className="container">
          <h3 className="text-2xl font-medium">My Experience</h3>
          <div className="mt-8 space-y-6">
            {experiences.length > 0 ? (
              experiences.map((exp) => (
                <div key={exp.id} className="bg-zinc-700/60 rounded-2xl border border-zinc-400 text-center p-6">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="w-[30%] md:w-[20%] flex items-center justify-center">
                      {exp.companyImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={exp.companyImage}
                          alt={exp.companyName}
                          className="rounded-full w-full object-cover object-center"
                        />
                      ) : (
                        <div className="w-full aspect-square rounded-full bg-zinc-800 border-2 border-zinc-600 flex items-center justify-center text-zinc-400">
                          {exp.companyName.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="text-left flex-1 items-center md:items-start flex flex-col justify-center">
                      <p className="text-base text-zinc-300">
                        {monthNames[exp.start_month - 1]} {exp.start_year} -{" "}
                        {exp.end_month ? `${monthNames[exp.end_month - 1]} ${exp.end_year}` : "Present"}
                        <span className="mx-2 text-zinc-500">|</span>
                        {exp.type}
                      </p>
                      <h2 className="font-semibold text-xl my-2 leading-relaxed">
                        {exp.title} at {exp.companyName}
                      </h2>
                      <p className="text-base leading-relaxed text-zinc-400">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-zinc-500">No experiences added yet.</p>
            )}
          </div>
        </div>
      </section>
      
      <section id="projects" className="pt-20 pb-40 border-t border-t-zinc-700">
        <div className="container">
          <h3 className="text-2xl font-medium">My Projects</h3>
          <ProjectSection projects={projects} />
        </div>
      </section>
      
      <div className="pb-20">
        <Footer />
      </div>
    </div>
  );
}
