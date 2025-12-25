import { queryOptions } from "@tanstack/react-query";
import { TagScores } from "@/types/TagScores";
import { UserGetTopArtistsResponse } from "@/types/api/responses/UserGetTopArtistsResponse.ts";
import {
  ArtistGetTopTagsResponse,
  emptyArtistGetTopTagsResponse,
} from "@/types/api/responses/ArtistGetTopTagsResponse.ts";

/**
 * Creates query options for fetching and calculating tag scores for a user.
 * @param user The Last.fm username.
 * @param userGetTopArtistsResponse The response from the userGetTopArtists query.
 * @param artistGetTopTagsResponse The response from the artistGetTopTags query.
 */
export const userGetTopTagsQueryOptions = (
  user: string,
  userGetTopArtistsResponse: UserGetTopArtistsResponse | undefined,
  artistGetTopTagsResponse:
    | (ArtistGetTopTagsResponse | undefined)[]
    | undefined,
) =>
  queryOptions({
    queryKey: ["tagScores", user], // Include tags in key for cache invalidation
    queryFn: async () => {
      if (!user || !userGetTopArtistsResponse || !artistGetTopTagsResponse)
        return new Map() as TagScores;

      const artists = userGetTopArtistsResponse.topartists?.artist;
      if (!artists) return new Map() as TagScores;

      const tagScores: TagScores = new Map();

      artists.forEach((artist, index) => {
        const result =
          artistGetTopTagsResponse[index] ?? emptyArtistGetTopTagsResponse;
        const artistTags = result?.toptags?.tag;
        const artistPlaycount = parseInt(artist.playcount, 10);

        if (artistTags) {
          artistTags.forEach((tag) => {
            const tagWeight = parseInt(tag.count, 10);
            const contribution = artistPlaycount * (tagWeight / 100);
            const currentScore = tagScores.get(tag.name) || 0;
            tagScores.set(tag.name, currentScore + contribution);
          });
        }
      });

      return tagScores;
    },
    // The query should only run when all dependencies are met
    enabled:
      !!user &&
      !!userGetTopArtistsResponse &&
      !!artistGetTopTagsResponse &&
      artistGetTopTagsResponse.every((data) => !!data),
    staleTime: 24 * 60 * 60 * 1000,
  });
