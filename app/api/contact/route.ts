import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";

export async function POST(req: NextRequest) {
  // Parse and validate the incoming payload
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 422 }
    );
  }

  const { name, email, company, service, message } = parsed.data;

  // ─────────────────────────────────────────────────────────────
  // INTEGRATION POINT: persist to Supabase (or any Postgres DB)
  //
  // 1. Install: npm install @supabase/supabase-js
  // 2. Add env vars: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
  // 3. Create a `contact_submissions` table:
  //
  //    create table contact_submissions (
  //      id         uuid primary key default gen_random_uuid(),
  //      name       text not null,
  //      email      text not null,
  //      company    text not null,
  //      service    text not null,
  //      message    text not null,
  //      created_at timestamptz default now()
  //    );
  //
  // 4. Uncomment and use the snippet below:
  //
  //    import { createClient } from "@supabase/supabase-js";
  //    const supabase = createClient(
  //      process.env.SUPABASE_URL!,
  //      process.env.SUPABASE_SERVICE_ROLE_KEY!
  //    );
  //    const { error } = await supabase
  //      .from("contact_submissions")
  //      .insert([{ name, email, company, service, message }]);
  //    if (error) throw error;
  //
  // OPTIONAL: send a notification email via Resend / SendGrid
  // after the DB insert succeeds.
  // ─────────────────────────────────────────────────────────────

  // Placeholder: log to server console for local dev
  console.log("[contact] New submission", { name, email, company, service, message });

  return NextResponse.json({ success: true }, { status: 200 });
}
