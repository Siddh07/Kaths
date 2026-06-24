"use server";
import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json(
      {
        status: "error",
        message: "No file provided",
      },
      { status: 400 }
    );
  }

  const supabase = await createClient();
  //   const { data, error } = await supabase.storage.from("categories").upload(file.name, file);
  // do using drizzle orm
  const { data, error } = await supabase.storage.from("public").upload(`categories/${file.name}`, file);
  return NextResponse.json(
    {
      data,
      error,
    },
    { status: error ? 500 : 200 }
  );
}