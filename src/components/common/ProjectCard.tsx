"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import Link from "next/link";

interface ProjectCardType {
  id: number;
  title: string;
  description: string;
  techstack: string;
  image: StaticImageData | string | null;
  className?: string;
  link?: string;
}

export function ProjectModal({
  isOpen,
  onClose,
  title,
  description,
  techstack,
  image,
  link,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  techstack: string;
  image: StaticImageData | string | null;
  link?: string;
}) {
  const techstacks = techstack.split(",");

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg md:max-w-2xl lg:max-w-4xl">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Detail Project */}
          <div className="flex-1">
            <DialogHeader className="py-8">
              <div className="flex justify-center md:justify-start flex-wrap gap-2">
                {techstacks.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs rounded-full border border-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <DialogTitle className="text-3xl mt-8 font-semibold">
                {title}
              </DialogTitle>
              <DialogDescription className="mt-4 text-zinc-300 leading-relaxed">
                {description}
              </DialogDescription>
            </DialogHeader>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-base bg-primary text-white rounded-lg hover:bg-blue-600 transition-all duration-300 ease-out text-center font-medium cursor-pointer"
              >
                See Project <GoArrowUpRight className="ml-1 inline-block" />
              </a>
            )}
          </div>

          <div className="flex-1 flex justify-center items-center">
            {image ? (
              <Image
                src={image as any}
                alt={title}
                width={400}
                height={400}
                quality={70}
                className="rounded-xl h-96 object-cover object-top shadow-lg"
              />
            ) : (
              <div className="w-full h-96 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-500">
                No Image Available
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function ProjectCard({
  id,
  title,
  description,
  techstack,
  image,
  className,
  link,
}: ProjectCardType) {
  const [techstacks, setTechstacks] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setTechstacks(techstack.split(","));
  }, [techstack]);

  return (
    <>
      <div
        className={`${className} hover:scale-102 rounded-2xl transition-all duration-300 ease-in-out group h-120 bg-zinc-700 rounded-t-2xl mb-4 overflow-hidden`}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-full cursor-pointer"
        >
          <div className="p-4">
            <div className="flex items-end justify-between">
              <div className="flex flex-wrap items-center gap-2 mt-4">
                {techstacks != null &&
                  techstacks.map((text) => (
                    <span
                      key={text}
                      className="p-2 text-xs rounded-full border border-white"
                    >
                      {text}
                    </span>
                  ))}
              </div>
              <span className="text-2xl">
                <GoArrowUpRight />
              </span>
            </div>
            <h2 className="text-3xl text-start font-semibold mb-4 mt-6 leading-12">
              {title}
            </h2>
          </div>
          <div className="bg-zinc-800 rounded-b-2xl h-80 relative overflow-hidden">
            {image ? (
              <Image
                src={image as any}
                alt="Project Image"
                width={400}
                height={400}
                className="rounded-lg w-[80%] absolute top-20 md:top-32 group-hover:top-10 group-hover:border-2 group-hover:border-zinc-400 right-4 left-4 bottom-4 -skew-4 transition-all duration-300 ease-in-out"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 mt-10">
                <p>No Image</p>
              </div>
            )}
          </div>
        </button>
      </div>

      <ProjectModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
        description={description}
        techstack={techstack}
        image={image}
        link={link}
      />
    </>
  );
}
