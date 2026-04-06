import { readData } from "@/lib/jsonDatabase";
import { notFound } from "next/navigation";
import ProjectForm from "@/app/admin/projects/components/ProjectForm";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const projectId = Number(resolvedParams.id);

  if (isNaN(projectId)) {
    notFound();
  }

  const { projects } = await readData();
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-6">
      <ProjectForm initialData={project} />
    </div>
  );
}
