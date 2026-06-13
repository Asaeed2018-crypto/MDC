import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().min(1, "Company name is required"),
  service: z.enum(
    ["cloud", "ai", "platform", "data", "security", "strategy", "other"],
    { required_error: "Please select a service" }
  ),
  message: z.string().min(20, "Please tell us a bit more (min 20 characters)"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
