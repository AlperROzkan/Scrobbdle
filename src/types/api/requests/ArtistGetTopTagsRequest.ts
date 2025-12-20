import * as z from "zod";

/**
 * The request data for the artist.getTopTags method.
 * Use mbid instead of artist if available.
 */
export const ArtistGetTopTagsRequestSchema = z.object({
    artist: z.string(),
    mbid: z.string().optional().nullable(),
});

export type ArtistGetTopTagsRequest = z.infer<typeof ArtistGetTopTagsRequestSchema>;
