import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.name || !body.email || !body.message) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        name: body.name,
        email: body.email,
        projectType: body.projectType || "General",
        message: body.message,
      },
    });

    return Response.json({ ok: true, id: inquiry.id });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
