import { readData } from "@/lib/jsonDatabase";
import { notFound } from "next/navigation";
import ExperienceForm from "@/app/admin/experiences/components/ExperienceForm";

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const experienceId = Number(resolvedParams.id);

  if (isNaN(experienceId)) {
    notFound();
  }

  const { experiences } = await readData();
  const experience = experiences.find((e) => e.id === experienceId);

  if (!experience) {
    notFound();
  }

  return (
    <div className="py-6">
      <ExperienceForm initialData={experience} />
    </div>
  );
}
