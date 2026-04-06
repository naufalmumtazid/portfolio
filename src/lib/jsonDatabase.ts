import fs from "fs/promises";
import path from "path";

export interface Project {
  id: number;
  title: string;
  description: string;
  techstack: string;
  image: string | null;
  start_month: number;
  start_year: number | null;
  end_month: number;
  end_year: number | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Experience {
  id: number;
  title: string;
  companyName: string;
  companyImage: string | null;
  description: string;
  start_month: number;
  start_year: number;
  end_month: number | null;
  end_year: number | null;
  type: string; // e.g., Internship, Full-time
  createdAt?: string;
  updatedAt?: string;
}

export interface DatabaseData {
  projects: Project[];
  experiences: Experience[];
  users: any[];
}

const dbPath = path.join(process.cwd(), "data.json");

const defaultData: DatabaseData = {
  projects: [],
  experiences: [],
  users: [],
};

export async function readData(): Promise<DatabaseData> {
  try {
    const data = await fs.readFile(dbPath, "utf-8");
    return JSON.parse(data);
  } catch (error: any) {
    if (error.code === "ENOENT") {
      await writeData(defaultData);
      return defaultData;
    }
    throw error;
  }
}

export async function writeData(data: DatabaseData): Promise<void> {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2), "utf-8");
}
