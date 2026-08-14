import type { EnquiryPayload } from "./enquiry.server";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/twilio";

/** Office WhatsApp number that receives enquiry alerts (E.164, no +). */
const NOTIFY_TO = "256758404204";

function buildText(data: EnquiryPayload) {
  const lines = [
    "*New enquiry — chomatravels.com*",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    data.destination ? `Destination: ${data.destination}` : null,
    data.dates ? `Travel dates: ${data.dates}` : null,
    data.pax ? `Travellers: ${data.pax}` : null,
    data.services ? `Services: ${data.services}` : null,
    data.message ? `\nMessage:\n${data.message}` : null,
  ].filter(Boolean);
  return lines.join("\n");
}

/**
 * Sends a WhatsApp alert to the office number for every new enquiry.
 * Never throws — the enquiry itself must not fail if messaging is down.
 */
export async function sendEnquiryWhatsApp(data: EnquiryPayload) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const twilioKey = process.env["TWILIO_API_KEY"];
  const accountSid = process.env["TWILIO_ACCOUNT_SID"];
  const from = process.env["TWILIO_WHATSAPP_FROM"]; // e.g. whatsapp:+14155238886

  if (!lovableKey || !twilioKey || !accountSid || !from) {
    console.warn("WhatsApp notification skipped: Twilio is not fully configured");
    return { ok: false as const, skipped: true as const };
  }

  const body = new URLSearchParams({
    From: from.startsWith("whatsapp:") ? from : `whatsapp:${from}`,
    To: `whatsapp:+${NOTIFY_TO}`,
    Body: buildText(data),
  });

  try {
    const res = await fetch(`${GATEWAY_URL}/2010-04-01/Accounts/${accountSid}/Messages.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": twilioKey,
      },
      body: body.toString(),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`Twilio WhatsApp failed [${res.status}]: ${text}`);
      return { ok: false as const, skipped: false as const };
    }
    return { ok: true as const };
  } catch (err) {
    console.error("Twilio WhatsApp request error", err);
    return { ok: false as const, skipped: false as const };
  }
}
