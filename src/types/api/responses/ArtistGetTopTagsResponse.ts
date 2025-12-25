import * as z from "zod";
import { TagSchema } from "@/types/api/tag.ts";

/**
 * The top tags for a given artist.
 * Response from the artist.getTopTags method.
 */
export const ArtistGetTopTagsResponseSchema = z.object({
  toptags: z.object({
    tag: z.array(TagSchema),
    "@attr": z.object({
      artist: z.string(),
    }),
  }),
});

/**
 * The type of the ArtistGetTopTagsResponseSchema.
 */
export type ArtistGetTopTagsResponse = z.infer<
  typeof ArtistGetTopTagsResponseSchema
>;

/**
 * An empty response for when the artist has no top tags.
 */
export const emptyArtistGetTopTagsResponse: ArtistGetTopTagsResponse = {
  toptags: { tag: [], "@attr": { artist: "" } },
};
