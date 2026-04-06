"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createProjectAction,
  updateProjectAction,
} from "@/app/admin/projects/actions";
import Link from "next/link";
import { ArrowLeft, Image as ImageIcon } from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema, ProjectFormValues } from "@/schema/projectSchema";

type ProjectFormProps = {
  initialData?: {
    id: number;
    title: string;
    description: string;
    techstack: string;
    image: string | null;
    start_month: number;
    start_year: number | null;
    end_month: number;
    end_year: number | null;
  };
};

export default function ProjectForm({ initialData }: ProjectFormProps) {
  const [isPending, setIsPending] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialData?.image || null,
  );

  const isEdit = !!initialData;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      techstack: initialData?.techstack || "",
      start_month: initialData?.start_month || 1,
      start_year: initialData?.start_year || new Date().getFullYear(),
      end_month: initialData?.end_month || new Date().getMonth() + 1,
      end_year: initialData?.end_year || null,
    },
  });

  const onSubmit = async (data: ProjectFormValues) => {
    setIsPending(true);
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("techstack", data.techstack);
      formData.append("start_month", data.start_month.toString());
      formData.append("start_year", data.start_year.toString());
      formData.append("end_month", data.end_month?.toString() ?? "");

      if (data.end_year !== null && data.end_year !== undefined) {
        formData.append("end_year", data.end_year.toString());
      }

      if (data.image && data.image.length > 0) {
        formData.append("image", data.image[0]);
      }

      if (isEdit && initialData) {
        await updateProjectAction(initialData.id, formData);
      } else {
        await createProjectAction(formData);
      }
    } catch (error) {
      console.error(error);
      setIsPending(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/projects">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="border-gray-800 text-gray-300 hover:bg-gray-800"
          >
            <ArrowLeft size={16} />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          {isEdit ? "Edit Project" : "Add New Project"}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-gray-900 border border-gray-800 rounded-lg p-6 space-y-6"
      >
        <div className="space-y-2">
          <Label htmlFor="title" className="text-gray-300">
            Project Title
          </Label>
          <Input
            id="title"
            placeholder="e.g. E-Commerce Dashboard"
            className="bg-gray-950 border-gray-800 text-white"
            {...register("title")}
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description" className="text-gray-300">
            Description
          </Label>
          <textarea
            id="description"
            rows={4}
            className="flex w-full rounded-md border border-gray-800 bg-gray-950 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Briefly describe the project..."
            {...register("description")}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="techstack" className="text-gray-300">
            Tech Stack (comma separated)
          </Label>
          <Input
            id="techstack"
            placeholder="e.g. Next.js, TailwindCSS, Drizzle"
            className="bg-gray-950 border-gray-800 text-white"
            {...register("techstack")}
          />
          {errors.techstack && (
            <p className="text-red-500 text-sm">{errors.techstack.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="image" className="text-gray-300">
            Project Image / Thumbnail
          </Label>
          <div className="flex items-center gap-6">
            <div className="w-32 h-24 bg-gray-950 border border-gray-800 rounded flex items-center justify-center overflow-hidden flex-shrink-0">
              {imagePreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="text-gray-600" size={32} />
              )}
            </div>
            <div className="flex-1">
              <Input
                id="image"
                type="file"
                accept="image/*"
                className="bg-gray-950 border-gray-800 text-gray-300 cursor-pointer file:cursor-pointer file:bg-gray-800 file:text-white file:border-0 file:mr-4 file:px-4 file:py-1 hover:file:bg-gray-700 transition"
                {...register("image")}
                onChange={(e) => {
                  handleImageChange(e);
                  register("image").onChange(e); // Trigger react hook form validation
                }}
              />
              <p className="text-xs text-gray-500 mt-2">
                {isEdit
                  ? "Leave empty to keep the current image. Only image files are allowed."
                  : "Select an image file for this project."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="start_month" className="text-gray-300">
              Start Month (1-12)
            </Label>
            <Input
              id="start_month"
              type="number"
              className="bg-gray-950 border-gray-800 text-white"
              {...register("start_month", { valueAsNumber: true })}
            />
            {errors.start_month && (
              <p className="text-red-500 text-sm">
                {errors.start_month.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="start_year" className="text-gray-300">
              Start Year
            </Label>
            <Input
              id="start_year"
              type="number"
              className="bg-gray-950 border-gray-800 text-white"
              {...register("start_year", { valueAsNumber: true })}
            />
            {errors.start_year && (
              <p className="text-red-500 text-sm">
                {errors.start_year.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="end_month" className="text-gray-300">
              End Month (1-12)
            </Label>
            <Input
              id="end_month"
              type="number"
              className="bg-gray-950 border-gray-800 text-white"
              {...register("end_month", { valueAsNumber: true })}
            />
            {errors.end_month && (
              <p className="text-red-500 text-sm">{errors.end_month.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="end_year" className="text-gray-300">
              End Year (Leave empty if present)
            </Label>
            <Input
              id="end_year"
              type="number"
              className="bg-gray-950 border-gray-800 text-white"
              {...register("end_year", { valueAsNumber: true })}
            />
            {errors.end_year && (
              <p className="text-red-500 text-sm">{errors.end_year.message}</p>
            )}
          </div>
        </div>

        <div className="pt-4 flex gap-4">
          <Button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save Project"}
          </Button>
          <Link href="/admin/projects" className="flex-1">
            <Button
              type="button"
              variant="outline"
              className="w-full border-gray-800 text-gray-300 hover:bg-gray-800"
            >
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
