"use server";

import { readData, writeData } from "@/lib/jsonDatabase";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeFile, unlink } from "fs/promises";
import path from "path";
import fs from "fs";

// Helper function to save file locally
async function saveFile(file: File): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), "public", "uploads", "projects");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

  const originalName = file.name.replace(/[^a-zA-Z0-9.]/g, "");
  const filename = `${uniqueSuffix}-${originalName}`;
  const filepath = path.join(uploadDir, filename);

  await writeFile(filepath, buffer);

  return `/uploads/projects/${filename}`;
}

export async function createProjectAction(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const techstack = formData.get("techstack") as string;
  const imageFile = formData.get("image") as File | null;

  const start_month = Number(formData.get("start_month"));
  const start_year = Number(formData.get("start_year"));
  const end_month = Number(formData.get("end_month"));
  const end_year = formData.get("end_year")
    ? Number(formData.get("end_year"))
    : null;

  let imagePath = null;
  if (imageFile && imageFile.size > 0) {
    imagePath = await saveFile(imageFile);
  }

  const data = await readData();
  const newId =
    data.projects.length > 0
      ? Math.max(...data.projects.map((p) => p.id)) + 1
      : 1;

  data.projects.push({
    id: newId,
    title,
    description,
    techstack,
    image: imagePath,
    start_month,
    start_year,
    end_month,
    end_year,
  });

  await writeData(data);

  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function updateProjectAction(id: number, formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const techstack = formData.get("techstack") as string;
  const imageFile = formData.get("image") as File | null;

  const start_month = Number(formData.get("start_month"));
  const start_year = Number(formData.get("start_year"));
  const end_month = Number(formData.get("end_month"));
  const end_year = formData.get("end_year")
    ? Number(formData.get("end_year"))
    : null;

  const data = await readData();
  const projectIndex = data.projects.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    throw new Error("Project not found");
  }

  const existingProject = data.projects[projectIndex];
  let imagePath = existingProject.image;

  if (imageFile && imageFile.size > 0) {
    const newImagePath = await saveFile(imageFile);
    if (newImagePath) {
      if (existingProject.image && existingProject.image.startsWith("/uploads")) {
        const oldImagePath = path.join(process.cwd(), "public", existingProject.image);
        if (fs.existsSync(oldImagePath)) {
          await unlink(oldImagePath);
        }
      }
      imagePath = newImagePath;
    }
  }

  data.projects[projectIndex] = {
    ...existingProject,
    title,
    description,
    techstack,
    image: imagePath,
    start_month,
    start_year,
    end_month,
    end_year,
  };

  await writeData(data);

  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function deleteProjectAction(id: number) {
  try {
    const data = await readData();
    const existingProject = data.projects.find((p) => p.id === id);

    if (existingProject?.image && existingProject.image.startsWith("/uploads")) {
      const imagePath = path.join(process.cwd(), "public", existingProject.image);
      if (fs.existsSync(imagePath)) {
        await unlink(imagePath);
      }
    }

    data.projects = data.projects.filter((p) => p.id !== id);
    await writeData(data);

    revalidatePath("/admin/projects");
    return { success: true, message: "Project deleted successfully" };
  } catch (error) {
    console.error("Failed to delete project:", error);
    return { success: false, message: "Failed to delete project" };
  }
}
