import type { EnquiryPayload } from "./enquiry.server";

const EGOSMS_URL = "https://www.egosms.co/api/v1/plus/json/";

/** Office number that receives enquiry alerts (E.164). */
const NOTIFY_TO = "+256758404204";

function buildText(data: EnquiryPayload) {
  const lines = [
    "New enquiry - chomatravels.com",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    data.destination ? `Dest: ${data.destination}` : null,
    data.dates ? `Dates: ${data.dates}` : null,
    data.pax ? `Pax: ${data.pax}` : null,
    data.services ? `Services: ${data.services}` : null,
    data.message ? `Msg: ${data.message}` : null,
  ].filter(Boolean);
  // Keep the alert compact for SMS delivery.
  return lines.join("\n").slice(0, 640);
}

/**
 * Sends an instant SMS alert (via EgoSMS) to the office number for every new
 * enquiry. Never throws — the enquiry must not fail if messaging is down.
 */
export async function sendEnquiryWhatsApp(data: EnquiryPayload) {
  const username = process.env["EGOSMS_USERNAME"];
  const password = process.env["EGOSMS_PASSWORD"];
  const sender = process.env["EGOSMS_SENDER_ID"] || "ChomaTravels";

  if (!username || !password) {
    console.warn("Enquiry alert skipped: EgoSMS is not configured");
    return { ok: false as const, skipped: true as const };
  }

  try {
    const res = await fetch(EGOSMS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        method: "SendSms",
        userdata: { username, password },
        msgdata: [
          {
            number: NOTIFY_TO,
            message: buildText(data),
            senderid: sender,
            priority: "0",
          },
        ],
      }),
    });

    const text = await res.text();
    if (!res.ok || /Failed|error/i.test(text)) {
      console.error(`EgoSMS alert failed [${res.status}]: ${text}`);
      return { ok: false as const, skipped: false as const };
    }
    return { ok: true as const };
  } catch (err) {
    console.error("EgoSMS request error", err);
    return { ok: false as const, skipped: false as const };
  }
}
