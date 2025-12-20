import * as z from "zod";

/**
 * The request data for the user.getTopArtists method.
 */
export const UserGetTopArtistsRequestSchema = z.object({
  user: z.string(),
});

export type UserGetTopArtistsRequest = z.infer<
  typeof UserGetTopArtistsRequestSchema
>;
