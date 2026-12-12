import { NextRequest, NextResponse } from "next/server";

interface AppointmentRequestBody {
  name?: string;
  phone?: string;
  email?: string;
  concern?: string;
  branch?: string;
  date?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  landing_page?: string;
  referrer?: string;
}

export async function POST(request: NextRequest) {
  const webhookUrl = process.env.MISSKIN_LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.error("MISSKIN_LEAD_WEBHOOK_URL is not configured.");
    return NextResponse.json(
      {
        error:
          "Consultation booking service is not configured yet. Please call +91 95386 66485.",
      },
      { status: 500 }
    );
  }

  let body: AppointmentRequestBody;
  try {
    body = (await request.json()) as AppointmentRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();
  const concern = (body.concern ?? "").trim() || "General Skin Consultation";
  const branch = (body.branch ?? "").trim() || "Bengaluru Clinic";
  const date = (body.date ?? "").trim();

  const phoneDigits = phone.replace(/\D/g, "");
  if (!name || phoneDigits.length < 8) {
    return NextResponse.json(
      { error: "Please provide your full name and a valid phone number." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  const summaryParts = [
    `Primary Concern: ${concern}`,
    `Preferred Branch: ${branch}`,
    date ? `Preferred Date: ${date}` : null,
  ].filter(Boolean);

  // Include both canonical LeadFlow CRM keys (full_name, mobile, email, message, utm_*)
  // and explicit clinic aliases so custom CRM field mappings work cleanly.
  const leadPayload = {
    full_name: name,
    name,
    mobile: phone,
    phone,
    phone_number: phone,
    email,
    concern,
    branch,
    preferred_date: date || undefined,
    message: summaryParts.join(" | "),
    utm_source: (body.utm_source ?? "").trim() || "website",
    utm_medium: (body.utm_medium ?? "").trim() || "organic",
    utm_campaign: (body.utm_campaign ?? "").trim() || "consultation_form",
    utm_content: (body.utm_content ?? "").trim(),
    utm_term: (body.utm_term ?? "").trim(),
    gclid: (body.gclid ?? "").trim(),
    fbclid: (body.fbclid ?? "").trim(),
    landing_page: (body.landing_page ?? "").trim(),
    referrer: (body.referrer ?? "").trim(),
    source_form: "Misskin Consultation Form",
  };

  try {
    const upstreamRes = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(leadPayload),
      cache: "no-store",
    });

    if (!upstreamRes.ok) {
      const upstreamText = await upstreamRes.text().catch(() => "");
      console.error(
        `LeadFlow webhook failed (${upstreamRes.status}): ${upstreamText.slice(0, 300)}`
      );
      return NextResponse.json(
        {
          error:
            "Unable to save your request right now. Please try again or call +91 95386 66485.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("LeadFlow webhook request error:", err);
    return NextResponse.json(
      {
        error:
          "Network error while submitting your request. Please call +91 95386 66485.",
      },
      { status: 502 }
    );
  }
}
