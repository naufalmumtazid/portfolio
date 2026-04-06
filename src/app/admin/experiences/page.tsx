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
import DeleteExperienceButton from "@/app/admin/experiences/components/DeleteExperienceButton";

export default async function AdminExperiencesPage() {
  const { experiences } = await readData();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Experiences
        </h1>
        <Link href="/admin/experiences/new">
          <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <Plus size={16} /> Add Experience
          </Button>
        </Link>
      </div>

      {experiences.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-800 rounded-lg">
          <p className="text-gray-400 mb-4">
            No experiences found. Add one to get started.
          </p>
          <Link href="/admin/experiences/new">
            <Button
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              <Plus size={16} className="mr-2" /> Add Your First Experience
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {experiences.map((exp) => (
            <Card
              key={exp.id}
              className="bg-gray-900 border-gray-800 overflow-hidden flex flex-col transition-all hover:border-gray-700"
            >
              {exp.companyImage ? (
                <div className="w-full relative h-48 bg-gray-950 border-b border-gray-800 px-4 py-8 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={exp.companyImage}
                    alt={exp.companyName}
                    className="h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-full h-48 bg-gray-950 border-b border-gray-800 flex items-center justify-center text-gray-600">
                  No Image Available
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  {exp.title}
                </CardTitle>
                <CardDescription className="text-gray-400 text-sm mt-1">
                  {exp.companyName} &bull; {exp.type}
                </CardDescription>
                <CardDescription className="text-gray-500 text-xs mt-1">
                  {monthNames[exp.start_month - 1]} {exp.start_year} -{" "}
                  {exp.end_month
                    ? `${monthNames[exp.end_month - 1]} ${exp.end_year}`
                    : "Present"}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-gray-300 line-clamp-3 mb-4">
                  {exp.description}
                </p>
              </CardContent>
              <CardFooter className="border-t border-gray-800 pt-4 pb-4 px-6 flex gap-3 bg-gray-900/50">
                <Link
                  href={`/admin/experiences/${exp.id}/edit`}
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
                <DeleteExperienceButton experienceId={exp.id} />
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
