import * as z from "zod";

export const ImageSchema = z.object({
    size: z.string(),
    "#text": z.string(),
});

export type Image = z.infer<typeof ImageSchema>;
