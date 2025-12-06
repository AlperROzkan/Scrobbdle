import * as z from "zod";
import {ArtistSchema} from "@/types/api/artist.ts";

/**
 * The top artists for a given user.
 * Response from the user.getTopArtists method.
 */
export const TopArtistsSchema = z.object({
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

export type TopArtists = z.infer<typeof TopArtistsSchema>;

/**
 * An empty top artists object.
 */
export const emptyTopArtists: TopArtists = {
    topartists: {artist: [], "@attr": {user: "", totalPages: "0", page: "0", perPage: "0", total: "0"}}
};