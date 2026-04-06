import { readData } from "@/lib/jsonDatabase";
import { loginSchema } from "@/schema/authSchema";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const body = await req.json();
    const result = loginSchema.safeParse(body);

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

    const { email, password } = result.data;

    const { users } = await readData();
    const user = users.filter((u) => u.email === email);

    if (user.length === 0) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 },
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user[0].password);

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          message: "Invalid email or password",
        },
        { status: 401 },
      );
    }

    const userPayload = {
      id: user[0].id,
      name: user[0].name,
      email: user[0].email,
      password: user[0].password,
      createdAt: user[0].createdAt,
      updatedAt: user[0].updatedAt,
    };

    const token = await jwt.sign(
      userPayload,
      process.env.JWT_SECRET_KEY as string,
      {
        expiresIn: "2d",
      },
    );

    cookieStore.set("token", token, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 2,
    });

    cookieStore.set("user", JSON.stringify(userPayload), {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 2,
    });

    return NextResponse.json(
      {
        message: "Login User Successfully",
        data: {
          token: token,
          data: userPayload,
        },
      },
      { status: 200 },
    );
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
