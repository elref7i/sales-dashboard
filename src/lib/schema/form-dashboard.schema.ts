import z from "zod";

export const formDashboardSchema = z.object({
  name: z.string(),
  value: z.string(),
});

export type FormDashboardFields = z.infer<typeof formDashboardSchema>;
