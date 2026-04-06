"use client";

import { useState } from "react";
import ProjectCard from "../common/ProjectCard";
export default function ProjectSection({ projects }: { projects: any[] }) {
  const limit = 3;
  const [visibleCount, setVisibleCount] = useState(limit);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + limit);
  };

  return (
    <>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8">
        {projects.slice(0, visibleCount).map((item) => (
          <ProjectCard key={item.id} {...item} />
        ))}
      </div>

      {visibleCount < projects.length && (
        <div className="flex justify-center mt-16">
          <button
            onClick={handleLoadMore}
            className="px-6 py-3 text-base bg-primary text-white rounded-lg hover:bg-blue-600 transition-all duration-300 ease-out text-center font-medium cursor-pointer"
          >
            Load More
          </button>
        </div>
      )}
    </>
  );
}
