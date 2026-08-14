import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { sendEnquiryEmail } from "./enquiry.server";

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
    const { sendEnquiryWhatsApp } = await import("./whatsapp.server");
    const [emailResult] = await Promise.all([
      sendEnquiryEmail(data),
      sendEnquiryWhatsApp(data),
    ]);
    return emailResult;
  });
