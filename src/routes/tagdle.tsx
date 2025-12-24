import React, { useState } from "react";
import { Button, Stack, TextField, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "@tanstack/react-form";
import { tagScoresQueryOptions } from "@/api/userGetTopTags.ts";
import type { UserGetTopArtistsRequest } from "@/types/api/requests/UserGetTopArtistsRequest";
import { TagdleButton } from "@/components/TagdleButton.tsx";

/**
 * Component for the /tagdle route.
 * @constructor
 */
const Tagdle = () => {
  const [userLogin, setUserLogin] =
    React.useState<UserGetTopArtistsRequest | null>(null);

  // The tag scores for the given user.
  const tagScoresQuery = useQuery(tagScoresQueryOptions(userLogin?.user ?? ""));
  const tagScores = tagScoresQuery.data ? Array.from(tagScoresQuery.data) : [];
  const isLoading = tagScoresQuery.isLoading && !!userLogin?.user;

  // Chosen tags
  const [revealedTag, setRevealedTag] = useState<[string, number]>(["", 0]);
  const [hiddenTag, setHiddenTag] = useState<[string, number]>(["", 0]);

  // The form to get a user's top tags.
  const form = useForm({
    defaultValues: { user: "" },
    onSubmit: async ({ value }) => {
      setUserLogin(value); // triggers the query
      if (tagScoresQuery.status === "success") {
        setRevealedTag(tagScores[Math.floor(Math.random() * tagScores.length)]);
        setHiddenTag(tagScores[Math.floor(Math.random() * tagScores.length)]);
      }
    },
  });

  return (
    <Stack spacing={2} alignItems="center">
      <Typography variant="h4">Tagdle</Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Scores are calculated by distributing playcounts from your top 30
        artists among their most popular tags, weighted by each tag's relevance.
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

      {tagScoresQuery.isError && (
        <Typography color="error" variant="body2">
          {(tagScoresQuery.error as Error)?.message ?? "Failed to fetch"}
        </Typography>
      )}

      {isLoading && <Typography variant="body2">Loading scores...</Typography>}

      {tagScores.length > 0 && (
        <Stack spacing={2} alignItems="center" direction="row">
          <TagdleButton
            tag={revealedTag}
            showScore={true}
            onClick={() => console.log("Tag clicked!")}
          />
          <TagdleButton
            tag={hiddenTag}
            showScore={false}
            onClick={() => console.log("Tag clicked!")}
          />
        </Stack>
      )}
    </Stack>
  );
};

export const Route = createFileRoute("/tagdle")({
  component: Tagdle,
});
