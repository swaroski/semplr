// app/api/fetch-user-logos/route.jsx

import { supabase } from "../../../lib/supabaseClient";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const uid = url.searchParams.get("uid");

    if (!uid) {
      return NextResponse.json(
        { error: "User UID is missing" },
        { status: 400 }
      );
    }

    // Query Supabase for user's logos
    const { data: logos, error } = await supabase
      .from("logos")
      .select("*")
      .eq("uid", uid)
      .order("created_at", { ascending: false }); // Optional: newest first

    if (error) {
      console.error("Supabase query error:", error);
      return NextResponse.json(
        { error: "Error fetching logos" },
        { status: 500 }
      );
    }

    return NextResponse.json(logos);
  } catch (error) {
    console.error("Error in fetch-user-logos:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

  

