const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";

export type EnquiryPayload = {
  name: string;
  email: string;
  phone: string;
  destination?: string;
  dates?: string;
  pax?: number;
  services?: string;
  message?: string;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function row(label: string, value?: string | number) {
  if (value === undefined || value === "" || value === null) return "";
  return `<tr><td style="padding:6px 12px 6px 0;color:#64748b;font-size:13px;">${esc(label)}</td><td style="padding:6px 0;color:#0f172a;font-size:14px;font-weight:600;">${esc(String(value))}</td></tr>`;
}

export async function sendEnquiryEmail(data: EnquiryPayload) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const resendKey = process.env["RESEND_API_KEY"];
  if (!lovableKey || !resendKey) {
    throw new Error("Email service is not configured");
  }

  const html = `
    <div style="font-family:Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#0A2540;margin:0 0 4px;">New travel enquiry</h2>
      <p style="color:#64748b;font-size:13px;margin:0 0 18px;">Submitted via chomatravels.com contact form</p>
      <table style="border-collapse:collapse;width:100%;">
        ${row("Name", data.name)}
        ${row("Email", data.email)}
        ${row("Phone", data.phone)}
        ${row("Destination", data.destination)}
        ${row("Travel dates", data.dates)}
        ${row("Travellers", data.pax)}
        ${row("Services", data.services)}
      </table>
      ${
        data.message
          ? `<div style="margin-top:18px;padding:14px 16px;background:#f5f7fa;border-radius:12px;"><p style="margin:0 0 6px;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:.08em;">Message</p><p style="margin:0;color:#0f172a;font-size:14px;line-height:1.6;white-space:pre-wrap;">${esc(data.message)}</p></div>`
          : ""
      }
    </div>`;

  const res = await fetch(`${GATEWAY_URL}/emails`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": resendKey,
    },
    body: JSON.stringify({
      // Resend sandbox: unverified domains may only send from onboarding@resend.dev
      // to the account owner. Verify chomatravels.com at resend.com/domains, then set
      // RESEND_FROM="Choma Travels <info@chomatravels.com>" and RESEND_TO="info@chomatravels.com".
      from: process.env["RESEND_FROM"] || "Choma Travels Website <onboarding@resend.dev>",
      to: [process.env["RESEND_TO"] || "richkayz@gmail.com"],
      reply_to: data.email,
      subject: `Travel enquiry from ${data.name}${data.destination ? ` — ${data.destination}` : ""}`,
      html,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`Resend request failed [${res.status}]: ${body}`);
    throw new Error(`Email delivery failed [${res.status}]`);
  }

  return { ok: true as const };
}
