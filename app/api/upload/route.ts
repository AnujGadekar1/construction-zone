// Path: app/api/upload/route.ts

import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {

  const data = await req.formData();
  const file: any = data.get("file");

  if (!file) {
    return NextResponse.json({ error: "No file uploaded" });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadPath = path.join(process.cwd(), "public/uploads", file.name);

  fs.writeFileSync(uploadPath, buffer);

  return NextResponse.json({
    message: "File uploaded",
    fileUrl: `/uploads/${file.name}`
  });

}