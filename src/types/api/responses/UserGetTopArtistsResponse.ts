import * as z from "zod";
import { ArtistSchema } from "@/types/api/artist.ts";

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
  }),
});

/**
 * The type of the UserGetTopArtistsResponseSchema.
 */
export type UserGetTopArtistsResponse = z.infer<
  typeof UserGetTopArtistsResponseSchema
>;

/**
 * An empty response for when the user has no top artists.
 */
export const emptyUserGetTopArtistsResponse: UserGetTopArtistsResponse = {
  topartists: {
    artist: [],
    "@attr": { user: "", totalPages: "", page: "", perPage: "", total: "" },
  },
};
