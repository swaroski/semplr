// app/api/clerk-webhook/route.js


import { Webhook }         from "svix";
import { createClient }    from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(req) {
  const svixId        = req.headers.get("svix-id");
  const svixTimestamp = req.headers.get("svix-timestamp");
  const svixSignature = req.headers.get("svix-signature");
  if (!svixId || !svixTimestamp || !svixSignature) {
    return new Response("Missing Svix headers", { status: 400 });
  }

  const raw = await req.text();
  let evt;
  try {
    evt = new Webhook(process.env.CLERK_WEBHOOK_SECRET).verify(raw, {
      "svix-id":        svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    });
  } catch (err) {
    console.error("Webhook signature failed:", err);
    return new Response("Invalid signature", { status: 400 });
  }

  if (evt.type === "user.created") {
    const { id, email_addresses, first_name, last_name } = evt.data;
    const email = email_addresses?.[0]?.email_address || "";
    const name  = `${first_name || ""} ${last_name || ""}`.trim();

    const { error } = await supabase
      .from("users")
      .upsert(
        {
          id,
          email,
          name,
          credits:    5,
          created_at: new Date().toISOString(),
        },
        { onConflict: "id" }
      );

    if (error) {
      console.error("Supabase upsert error:", error);
      return new Response("Database error", { status: 500 });
    }

    console.log("Clerk user synced to Supabase:", id);
  }

  return new Response("OK", { status: 200 });
}
