"use server";

import { readData, writeData } from "@/lib/jsonDatabase";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeFile, unlink } from "fs/promises";
import path from "path";
import fs from "fs";

async function saveFile(file: File): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), "public", "uploads", "experiences");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
  const originalName = file.name.replace(/[^a-zA-Z0-9.]/g, "");
  const filename = `${uniqueSuffix}-${originalName}`;
  const filepath = path.join(uploadDir, filename);

  await writeFile(filepath, buffer);

  return `/uploads/experiences/${filename}`;
}

export async function createExperienceAction(formData: FormData) {
  const title = formData.get("title") as string;
  const companyName = formData.get("companyName") as string;
  const type = formData.get("type") as string;
  const description = formData.get("description") as string;
  const companyImageFile = formData.get("companyImage") as File | null;

  const start_month = Number(formData.get("start_month"));
  const start_year = Number(formData.get("start_year"));
  const end_month = formData.get("end_month")
    ? Number(formData.get("end_month"))
    : null;
  const end_year = formData.get("end_year")
    ? Number(formData.get("end_year"))
    : null;

  let companyImagePath = null;
  if (companyImageFile && companyImageFile.size > 0) {
    companyImagePath = await saveFile(companyImageFile);
  }

  const data = await readData();
  const newId =
    data.experiences.length > 0
      ? Math.max(...data.experiences.map((e) => e.id)) + 1
      : 1;

  data.experiences.push({
    id: newId,
    title,
    companyName,
    type,
    description,
    companyImage: companyImagePath,
    start_month,
    start_year,
    end_month,
    end_year,
  });

  await writeData(data);

  revalidatePath("/admin/experiences");
  redirect("/admin/experiences");
}

export async function updateExperienceAction(id: number, formData: FormData) {
  const title = formData.get("title") as string;
  const companyName = formData.get("companyName") as string;
  const type = formData.get("type") as string;
  const description = formData.get("description") as string;
  const companyImageFile = formData.get("companyImage") as File | null;

  const start_month = Number(formData.get("start_month"));
  const start_year = Number(formData.get("start_year"));
  const end_month = formData.get("end_month")
    ? Number(formData.get("end_month"))
    : null;
  const end_year = formData.get("end_year")
    ? Number(formData.get("end_year"))
    : null;

  const data = await readData();
  const index = data.experiences.findIndex((e) => e.id === id);

  if (index === -1) {
    throw new Error("Experience not found");
  }

  const existing = data.experiences[index];
  let companyImagePath = existing.companyImage;

  if (companyImageFile && companyImageFile.size > 0) {
    const newImagePath = await saveFile(companyImageFile);
    if (newImagePath) {
      if (existing.companyImage && existing.companyImage.startsWith("/uploads")) {
        const oldImagePath = path.join(process.cwd(), "public", existing.companyImage);
        if (fs.existsSync(oldImagePath)) {
          await unlink(oldImagePath);
        }
      }
      companyImagePath = newImagePath;
    }
  }

  data.experiences[index] = {
    ...existing,
    title,
    companyName,
    type,
    description,
    companyImage: companyImagePath,
    start_month,
    start_year,
    end_month,
    end_year,
  };

  await writeData(data);

  revalidatePath("/admin/experiences");
  redirect("/admin/experiences");
}

export async function deleteExperienceAction(id: number) {
  try {
    const data = await readData();
    const existing = data.experiences.find((e) => e.id === id);

    if (existing?.companyImage && existing.companyImage.startsWith("/uploads")) {
      const imagePath = path.join(process.cwd(), "public", existing.companyImage);
      if (fs.existsSync(imagePath)) {
        await unlink(imagePath);
      }
    }

    data.experiences = data.experiences.filter((e) => e.id !== id);
    await writeData(data);

    revalidatePath("/admin/experiences");
    return { success: true, message: "Experience deleted successfully" };
  } catch (error) {
    console.error("Failed to delete experience:", error);
    return { success: false, message: "Failed to delete experience" };
  }
}
