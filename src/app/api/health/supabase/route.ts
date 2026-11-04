import { connection, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  await connection();

  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("supabase_health_check")
      .select("id")
      .limit(1);

    if (
      error &&
      error.code !== "42P01" &&
      error.code !== "PGRST205"
    ) {
      throw error;
    }

    return NextResponse.json({
      connected: true,
      message: "Supabase API is responding.",
    });
  } catch (error) {
    console.error("Supabase connection error:", error);

    return NextResponse.json(
      { connected: false, message: "Supabase connection failed." },
      { status: 500 }
    );
  }
}
