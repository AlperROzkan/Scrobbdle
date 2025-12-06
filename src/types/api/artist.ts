import * as z from "zod";
import {ImageSchema} from "@/types/api/image.ts";

export const ArtistSchema = z.object({
    streamable: z.string(),
    image: z.array(ImageSchema),
    mbid: z.string(),
    url: z.url(),
    playcount: z.string(),
    "@attr": z.object({
        rank: z.string(),
    }),
    name: z.string(),
});

export type Artist = z.infer<typeof ArtistSchema>;
