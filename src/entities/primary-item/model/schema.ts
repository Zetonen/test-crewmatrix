import { z } from "zod";

export const primaryItemSchema = z.object({
  id: z.string().uuid(),
  itemName: z.string().min(1, "Item name is required"),
  unit: z.enum(["EACH", "SQ-M"], { message: "Unit is required" }),
  laborUnitRate: z.number().positive("Rate must be positive"),
});

export const primaryItemFormSchema = z.object({
  itemName: z.string().min(1, "Item name is required"),
  unit: z.enum(["EACH", "SQ-M"], {
    message: "Unit is required",
  }),
  laborUnitRate: z.number().positive("Rate must be positive"),
});

export const DEFAULT_PRIMARY_ITEM_FORM_VALUES: Partial<PrimaryItemFormData> = {
  itemName: "",
  unit: "EACH",
  laborUnitRate: 0,
};

export type PrimaryItem = z.infer<typeof primaryItemSchema>;
export type PrimaryItemFormData = z.infer<typeof primaryItemFormSchema>;
export type PrimaryItemUnit = z.infer<typeof primaryItemSchema>["unit"];