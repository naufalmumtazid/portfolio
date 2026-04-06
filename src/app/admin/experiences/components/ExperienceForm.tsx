"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createExperienceAction,
  updateExperienceAction,
} from "@/app/admin/experiences/actions";
import Link from "next/link";
import { ArrowLeft, Image as ImageIcon } from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { experienceSchema, ExperienceFormValues } from "@/schema/experienceSchema";

type ExperienceFormProps = {
  initialData?: {
    id: number;
    title: string;
    companyName: string;
    type: string;
    description: string;
    companyImage: string | null;
    start_month: number;
    start_year: number | null;
    end_month: number | null;
    end_year: number | null;
  };
};

export default function ExperienceForm({ initialData }: ExperienceFormProps) {
  const [isPending, setIsPending] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialData?.companyImage || null,
  );

  const isEdit = !!initialData;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceSchema),
    defaultValues: {
      title: initialData?.title || "",
      companyName: initialData?.companyName || "",
      type: initialData?.type || "",
      description: initialData?.description || "",
      start_month: initialData?.start_month || 1,
      start_year: initialData?.start_year || new Date().getFullYear(),
      end_month: initialData?.end_month || null,
      end_year: initialData?.end_year || null,
    },
  });

  const onSubmit = async (data: ExperienceFormValues) => {
    setIsPending(true);
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("companyName", data.companyName);
      formData.append("type", data.type);
      formData.append("description", data.description);
      formData.append("start_month", data.start_month.toString());
      formData.append("start_year", data.start_year.toString());
      
      if (data.end_month !== null && data.end_month !== undefined) {
        formData.append("end_month", data.end_month.toString());
      }
      
      if (data.end_year !== null && data.end_year !== undefined) {
        formData.append("end_year", data.end_year.toString());
      }

      if (data.companyImage && data.companyImage.length > 0) {
        formData.append("companyImage", data.companyImage[0]);
      }

      if (isEdit && initialData) {
        await updateExperienceAction(initialData.id, formData);
      } else {
        await createExperienceAction(formData);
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
        <Link href="/admin/experiences">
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
          {isEdit ? "Edit Experience" : "Add New Experience"}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-gray-900 border border-gray-800 rounded-lg p-6 space-y-6"
      >
        <div className="space-y-2">
          <Label htmlFor="title" className="text-gray-300">
            Job Title
          </Label>
          <Input
            id="title"
            placeholder="e.g. Fullstack Developer"
            className="bg-gray-950 border-gray-800 text-white"
            {...register("title")}
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="companyName" className="text-gray-300">
            Company Name
          </Label>
          <Input
            id="companyName"
            placeholder="e.g. Acme Corp"
            className="bg-gray-950 border-gray-800 text-white"
            {...register("companyName")}
          />
          {errors.companyName && (
            <p className="text-red-500 text-sm">{errors.companyName.message}</p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="type" className="text-gray-300">
            Employment Type
          </Label>
          <Input
            id="type"
            placeholder="e.g. Full-time, Internship"
            className="bg-gray-950 border-gray-800 text-white"
            {...register("type")}
          />
          {errors.type && (
            <p className="text-red-500 text-sm">{errors.type.message}</p>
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
            placeholder="Briefly describe what you did..."
            {...register("description")}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="companyImage" className="text-gray-300">
            Company Image / Logo
          </Label>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gray-950 border border-gray-800 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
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
                id="companyImage"
                type="file"
                accept="image/*"
                className="bg-gray-950 border-gray-800 text-gray-300 cursor-pointer file:cursor-pointer file:bg-gray-800 file:text-white file:border-0 file:mr-4 file:px-4 file:py-1 hover:file:bg-gray-700 transition"
                {...register("companyImage")}
                onChange={(e) => {
                  handleImageChange(e);
                  register("companyImage").onChange(e); // Trigger react hook form validation
                }}
              />
              <p className="text-xs text-gray-500 mt-2">
                {isEdit
                  ? "Leave empty to keep the current image. Only image files are allowed."
                  : "Select an image file for this company."}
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
            {isPending ? "Saving..." : "Save Experience"}
          </Button>
          <Link href="/admin/experiences" className="flex-1">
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
