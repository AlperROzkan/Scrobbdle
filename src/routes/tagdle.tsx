import { useEffect, useState } from "react";
import { Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useQueries, useQuery } from "@tanstack/react-query";
import { useForm } from "@tanstack/react-form";
import { userGetTopTagsQueryOptions } from "@/api/userGetTopTags.ts";
import type { UserGetTopArtistsRequest } from "@/types/api/requests/UserGetTopArtistsRequest";
import { TagdleButton } from "@/components/TagdleButton.tsx";
import { userGetTopArtistsQueryOptions } from "@/api/userGetTopArtists.ts";
import { artistGetTopTagsQueryOptions } from "@/api/artistGetTopTags.ts";

/**
 * Component for the /tagdle route.
 * @constructor
 */
const Tagdle = () => {
  const [userLogin, setUserLogin] = useState<UserGetTopArtistsRequest | null>(
    null,
  );

  // The top artists for the given user.
  const userGetTopArtistsQuery = useQuery(
    userGetTopArtistsQueryOptions({ user: userLogin?.user ?? "" }),
  );

  // The tags for the artists fetched with a useQueries() dependent to userGetTopArtistsQuery.
  const artistGetTopTagsQuery = useQueries({
    queries:
      userGetTopArtistsQuery.data?.topartists?.artist.map((artist) =>
        artistGetTopTagsQueryOptions({
          artist: artist.name,
          mbid: artist.mbid,
        }),
      ) ?? [], // Ensure it defaults to an empty array
  });

  const allArtistsLoaded = artistGetTopTagsQuery.every((q) => q.isSuccess);

  // The top tags for the given user.
  const userGetTopTagsQuery = useQuery({
    ...userGetTopTagsQueryOptions(
      userLogin?.user ?? "",
      userGetTopArtistsQuery.data,
      artistGetTopTagsQuery.map((q) => q.data),
    ),
    enabled:
      !!userLogin?.user && !!userGetTopArtistsQuery.data && allArtistsLoaded,
  });

  const tagScores = userGetTopTagsQuery.data
    ? Array.from(userGetTopTagsQuery.data)
    : [];
  const isLoading =
    (userGetTopArtistsQuery.isLoading ||
      userGetTopTagsQuery.isLoading ||
      artistGetTopTagsQuery.some((q) => q.isLoading)) &&
    !!userLogin?.user;

  // Chosen tags
  const [revealedTag, setRevealedTag] = useState<[string, number]>(["", 0]);
  const [hiddenTag, setHiddenTag] = useState<[string, number]>(["", 0]);

  const [showHiddenScore, setShowHiddenScore] = useState(false);

  // The streak of the game
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  // Initialize tags when data is loaded
  useEffect(() => {
    if (userGetTopTagsQuery.status === "success" && tagScores.length > 0) {
      if (revealedTag[0] === "" && hiddenTag[0] === "") {
        setRevealedTag(tagScores[Math.floor(Math.random() * tagScores.length)]);
        setHiddenTag(tagScores[Math.floor(Math.random() * tagScores.length)]);
      }
    }
  }, [userGetTopTagsQuery.status, tagScores, revealedTag, hiddenTag]);

  // The form to get a user's top tags.
  const form = useForm({
    defaultValues: { user: "" },
    onSubmit: async ({ value }) => {
      setUserLogin(value); // triggers the query
    },
  });

  /**
   * Click handler for the tag buttons.
   * @param selectedTag The tag that was clicked UPON.
   */
  const clickTag = (selectedTag: [string, number]) => {
    if (showHiddenScore) return;

    let highestScoreTag: [string, number];
    if (hiddenTag[1] > revealedTag[1]) {
      highestScoreTag = hiddenTag;
    } else {
      highestScoreTag = revealedTag;
    }
    if (selectedTag[0] === highestScoreTag[0]) {
      setStreak(streak + 1);
      setBestStreak(Math.max(streak + 1, bestStreak));
    } else {
      setStreak(0);
    }

    setShowHiddenScore(true);

    setTimeout(() => {
      setRevealedTag(hiddenTag);
      setHiddenTag(tagScores[Math.floor(Math.random() * tagScores.length)]);
      setShowHiddenScore(false);
    }, 2000);
  };

  return (
    <Stack spacing={2} alignItems="center">
      <Typography variant="h4">Tagdle</Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Scores are calculated by distributing playcounts from your top 30
        artists among their most popular tags, weighted by each tag's relevance.
      </Typography>

      <Typography variant="overline" sx={{ mb: 2 }}>
        WARNING : EXTREMELY APPROXIMATIVE
      </Typography>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          e.stopPropagation();
          await form.handleSubmit();
        }}
      >
        <Stack spacing={2} alignItems="center">
          <form.Field
            name="user"
            children={({ state, handleChange, handleBlur }) => (
              <TextField
                id="user"
                label="Last.fm username"
                value={state.value ?? ""} // controlled, not defaultValue
                onChange={(e) => handleChange(e.target.value)}
                onBlur={handleBlur}
                placeholder="Last.fm username"
              />
            )}
          />

          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <Button variant="contained" type="submit" disabled={!canSubmit}>
                {isSubmitting ? "Loading…" : "Fetch tags"}
              </Button>
            )}
          />
        </Stack>
      </form>

      {userGetTopTagsQuery.isError && (
        <Typography color="error" variant="body2">
          {(userGetTopTagsQuery.error as Error)?.message ?? "Failed to fetch"}
        </Typography>
      )}

      {isLoading && <Typography variant="body2">Loading scores...</Typography>}

      <Stack spacing={2} alignItems="center" direction="row">
        <Paper>Streak: {streak}</Paper>
        <Paper>Best streak: {bestStreak}</Paper>
      </Stack>
      {tagScores.length > 0 && (
        <Stack spacing={2} alignItems="center" direction="row">
          <TagdleButton tag={revealedTag} showScore={true} onClick={clickTag} />
          <TagdleButton
            tag={hiddenTag}
            showScore={showHiddenScore}
            onClick={clickTag}
          />
        </Stack>
      )}
    </Stack>
  );
};

export const Route = createFileRoute("/tagdle")({
  component: Tagdle,
});
