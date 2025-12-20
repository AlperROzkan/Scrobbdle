import * as z from "zod";

/**
 * A tag associated with an artist and the number of tracks with that tag.
 */
export const TagSchema = z.object({
    "count": z.string(),
    "name": z.string(),
    "url": z.url()
});

export type Tag = z.infer<typeof TagSchema>;
