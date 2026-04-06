import Image from "next/image";
import babel from "./../../app/assets/icons/techstacks/babel.svg";
import bootstrap from "./../../app/assets/icons/techstacks/bootstrap.svg";
import expressjs from "./../../app/assets/icons/techstacks/expressjs.svg";
import flowbite from "./../../app/assets/icons/techstacks/flowbite.svg";
import jest from "./../../app/assets/icons/techstacks/jest.svg";
import jwt from "./../../app/assets/icons/techstacks/jwt.svg";
import laravel from "./../../app/assets/icons/techstacks/laravel.svg";
import mongodb from "./../../app/assets/icons/techstacks/mongodb.svg";
import mysqlWordmarkLight from "./../../app/assets/icons/techstacks/mysql-wordmark-light.svg";
import netlify from "./../../app/assets/icons/techstacks/netlify.svg";
import nextjsIconDark from "./../../app/assets/icons/techstacks/nextjs_icon_dark.svg";
import postcss from "./../../app/assets/icons/techstacks/postcss.svg";
import postgresql from "./../../app/assets/icons/techstacks/postgresql.svg";
import reactLight from "./../../app/assets/icons/techstacks/react_light.svg";
import sass from "./../../app/assets/icons/techstacks/sass.svg";
import sqlite from "./../../app/assets/icons/techstacks/sqlite.svg";
import typescript from "./../../app/assets/icons/techstacks/typescript.svg";
import tailwindcss from "./../../app/assets/icons/techstacks/tailwindcss.svg";
import tanstack from "./../../app/assets/icons/techstacks/tanstack.svg";
import vercel from "./../../app/assets/icons/techstacks/vercel.svg";
import vitejs from "./../../app/assets/icons/techstacks/vitejs.svg";
import wordpress from "./../../app/assets/icons/techstacks/wordpress.svg";
import shadcn from "./../../app/assets/icons/techstacks/shadcn.svg";
import github from "./../../app/assets/icons/techstacks/github.svg";

const techStacks = [
  { name: "Next JS", icon: nextjsIconDark },
  { name: "React", icon: reactLight },
  { name: "Vercel", icon: vercel },
  { name: "Shadcn", icon: shadcn },
  { name: "Express.js", icon: expressjs },
  { name: "Typescript", icon: typescript },
  { name: "Vite", icon: vitejs },
  { name: "Bootstrap", icon: bootstrap },
  { name: "Flowbite", icon: flowbite },
  { name: "Jest", icon: jest },
  { name: "JWT", icon: jwt },
  { name: "Laravel", icon: laravel },
  { name: "MongoDB", icon: mongodb },
  { name: "MySQL", icon: mysqlWordmarkLight },
  { name: "Netlify", icon: netlify },
  { name: "PostCSS", icon: postcss },
  { name: "PostgreSQL", icon: postgresql },
  { name: "Sass", icon: sass },
  { name: "SQLite", icon: sqlite },
  { name: "Tailwind CSS", icon: tailwindcss },
  { name: "Tanstack", icon: tanstack },
  { name: "WordPress", icon: wordpress },
  { name: "Github", icon: github },
  { name: "Babel", icon: babel },
];

export default function Techstack() {
  return (
    <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 items-center gap-8">
      {techStacks.map((tech) => (
        <div
          className="bg-zinc-700/60 rounded-full p-4 hover:scale-120 hover:rotate-12 transition-all duration-300 cursor-pointer ease-in-out flex items-center justify-center"
          key={tech.name}
        >
          <Image
            src={tech.icon}
            alt={tech.name}
            width={100}
            height={100}
            className="w-12 h-12 object-contain"
            loading="lazy"
            quality={70}
          />
        </div>
      ))}
    </div>
  );
}
