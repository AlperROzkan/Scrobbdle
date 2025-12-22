import { queryOptions } from "@tanstack/react-query";
import { userGetTopArtists } from "./userGetTopArtists";
import { artistGetTopTags } from "./artistGetTopTags";
import { TagScores } from "@/types/TagScores";

/**
 * Creates query options for fetching and calculating tag scores for a user.
 * @param user The Last.fm username.
 */
export const tagScoresQueryOptions = (user: string) =>
  queryOptions({
    queryKey: ["tagScores", user],
    queryFn: async () => {
      if (!user) return new Map() as TagScores;

      // 1. Fetch the user's top artists
      const topArtistsResponse = await userGetTopArtists({ data: { user } });
      const artists = topArtistsResponse.topartists?.artist || [];

      const tagScores: TagScores = new Map();

      // 2. Fetch top tags for each artist in parallel
      const artistTagsResults = await Promise.all(
        artists.map((a) =>
          artistGetTopTags({ data: { artist: a.name, mbid: a.mbid } }).catch(
            () => null,
          ),
        ),
      );

      // 3. Calculate weighted scores
      artists.forEach((artist, index) => {
        const result = artistTagsResults[index];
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
    enabled: !!user,
    staleTime: 24 * 60 * 60 * 1000, // Cache for 24 hours by default
  });
