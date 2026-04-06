import { readData, writeData } from "@/lib/jsonDatabase";
import { registerSchema } from "@/schema/authSchema";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = registerSchema.safeParse(body);

    if (!result.success) {
      const formatted = z.treeifyError(result.error);

      return NextResponse.json(
        {
          message: "Validation failed",
          errors: formatted,
        },
        { status: 422 },
      );
    }

    const { name, email, password } = result.data;
    const hashedPassword = await bcrypt.hash(password, 10);
    const data = await readData();
    const newId = data.users.length > 0 ? Math.max(...data.users.map((u) => u.id)) + 1 : 1;
    const newUser = { id: newId, name, email, password: hashedPassword, createdAt: new Date().toISOString() };
    data.users.push(newUser);
    await writeData(data);

    return NextResponse.json({
      message: "Register User Successfully",
      data: {
        name: name,
        email: email,
        password: hashedPassword,
      },
    });
  } catch (error) {
    console.error("Unexpected error:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      { status: 500 },
    );
  }
}
