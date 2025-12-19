import * as z from "zod";
import {ArtistSchema} from "@/types/api/artist.ts";

/**
 * The top artists for a given user.
 * Response from the user.getTopArtists method.
 */
export const UserGetTopArtistsResponseSchema = z.object({
    topartists: z.object({
        artist: z.array(ArtistSchema),
        "@attr": z.object({
            user: z.string(),
            totalPages: z.string(),
            page: z.string(),
            perPage: z.string(),
            total: z.string(),
        }),
    })
});

export type UserGetTopArtistsResponse = z.infer<typeof UserGetTopArtistsResponseSchema>;