// app/api/users/route.js
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(req) {
  const { userEmail, userName, uid } = await req.json();
  if (!uid || !userEmail || !userName) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Step 1: Check if the user exists
  const { data: existingUser, error: fetchError } = await supabase
    .from("users")
    .select("*")
    .eq("id", uid)
    .single();

  if (fetchError && fetchError.code !== "PGRST116") {
    console.error("Error fetching user:", fetchError);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }

  // Step 2: If the user doesn’t exist, insert with credits=5
  if (!existingUser) {
    const { error: insertError } = await supabase.from("users").insert({
      id:         uid,
      email:      userEmail,
      name:       userName,
      credits:    5, // ✅ only set for new users
      created_at: new Date().toISOString(),
    });

    if (insertError) {
      console.error("Error inserting user:", insertError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }
  } else {
    // Step 3: If the user exists, update name & email only
    const { error: updateError } = await supabase
      .from("users")
      .update({
        email: userEmail,
        name:  userName,
      })
      .eq("id", uid);

    if (updateError) {
      console.error("Error updating user:", updateError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }
  }

  // Step 4: Return the final user data
  const { data: finalUser, error: finalFetchError } = await supabase
    .from("users")
    .select("*")
    .eq("id", uid)
    .single();

  if (finalFetchError) {
    console.error("Error fetching final user:", finalFetchError);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }

  return NextResponse.json(finalUser);
}
