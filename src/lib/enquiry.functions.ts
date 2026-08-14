import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";


const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(6).max(30),
  destination: z.string().trim().max(120).optional(),
  dates: z.string().trim().max(80).optional(),
  pax: z.coerce.number().int().min(1).max(200).optional(),
  services: z.string().trim().max(200).optional(),
  message: z.string().trim().max(2000).optional(),
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { sendEnquiryEmail } = await import("./enquiry.server");
    const { sendEnquiryWhatsApp } = await import("./alerts.server");
    const [emailResult, smsResult] = await Promise.allSettled([
      sendEnquiryEmail(data),
      sendEnquiryWhatsApp(data),
    ]);

    if (emailResult.status === "rejected") {
      console.error("Enquiry email failed:", emailResult.reason);
    }
    if (smsResult.status === "rejected") {
      console.error("Enquiry SMS failed:", smsResult.reason);
    }

    // Never fail the visitor's submission because a notification channel is down.
    return {
      ok: true as const,
      emailSent: emailResult.status === "fulfilled",
      smsSent: smsResult.status === "fulfilled",
    };
  });
