import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { readData } from "@/lib/jsonDatabase";
import { Plus, Pencil } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import DeleteProjectButton from "@/app/admin/projects/components/DeleteProjectButton";

export default async function AdminProjectsPage() {
  const { projects } = await readData();

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Projects
        </h1>
        <Link href="/admin/projects/new">
          <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <Plus size={16} /> Add Project
          </Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-800 rounded-lg">
          <p className="text-gray-400 mb-4">
            No projects found. Add one to get started.
          </p>
          <Link href="/admin/projects/new">
            <Button
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              <Plus size={16} className="mr-2" /> Add Your First Project
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="bg-gray-900 border-gray-800 overflow-hidden flex flex-col transition-all hover:border-gray-700"
            >
              {project.image ? (
                <div className="w-full relative h-48 bg-gray-950 border-b border-gray-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-48 bg-gray-950 border-b border-gray-800 flex items-center justify-center text-gray-600">
                  No Image Available
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-gray-400 text-sm mt-1">
                  {monthNames[project.start_month - 1]} {project.start_year} -{" "}
                  {project.end_month
                    ? `${monthNames[project.end_month - 1]} ${project.end_year}`
                    : "Present"}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-gray-300 line-clamp-3 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techstack.split(",").map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-800 border border-gray-700 text-gray-300 px-2.5 py-1 rounded-full"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t border-gray-800 pt-4 pb-4 px-6 flex gap-3 bg-gray-900/50">
                <Link
                  href={`/admin/projects/${project.id}/edit`}
                  className="flex-1 flex"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
                  >
                    <Pencil size={14} className="mr-2" /> Edit
                  </Button>
                </Link>
                <DeleteProjectButton projectId={project.id} />
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
