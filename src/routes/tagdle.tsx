import React from "react";
import { Button, Stack, TextField, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useQueries, useQuery } from "@tanstack/react-query";
import { useForm } from "@tanstack/react-form";
import { userGetTopArtistsQueryOptions } from "@/api/userGetTopArtists";
import type { UserGetTopArtistsRequest } from "@/types/api/requests/UserGetTopArtistsRequest";
import { artistGetTopTagsQueryOptions } from "@/api/artistGetTopTags.ts";
import { ArtistGetTopTagsRequest } from "@/types/api/requests/ArtistGetTopTagsRequest.ts";

/**
 * Component for the /tagdle route.
 * @constructor
 */
const Tagdle = () => {
  const [request, setRequest] = React.useState<UserGetTopArtistsRequest | null>(
    null,
  );

  // The top artists for the given user.
  const userTopArtistsQuery = useQuery({
    ...userGetTopArtistsQueryOptions(request ?? { user: "" }),
    enabled: !!request?.user, // only fetch after submit with a non-empty user
  });

  // The top genres for each of the top artists for the given user.
  const artistsGetTopTags = useQueries({
    queries: userTopArtistsQuery.data
      ? userTopArtistsQuery.data.topartists.artist.map((a) => {
          const artistQuery: ArtistGetTopTagsRequest = {
            artist: a.name,
            mbid: a.mbid,
          };
          // Fetch the genre tags for each artist.
          return artistGetTopTagsQueryOptions(artistQuery);
        })
      : [],
  });

  // The form to get a user's top artists.
  const form = useForm({
    defaultValues: { user: "" },
    onSubmit: async ({ value }) => {
      setRequest(value); // triggers the query
    },
  });

  return (
    <Stack spacing={2} sx={{ maxWidth: 480, mt: 4 }}>
      <Typography variant="h4">Tagdle</Typography>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          e.stopPropagation();
          await form.handleSubmit();
        }}
      >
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
              {isSubmitting ? "Loading…" : "Fetch top artists"}
            </Button>
          )}
        />
      </form>
      {userTopArtistsQuery.isError && (
        <Typography color="error" variant="body2">
          {(userTopArtistsQuery.error as Error)?.message ?? "Failed to fetch"}
        </Typography>
      )}

      {/*userTopArtistsQuery.data && (
        <Stack spacing={1}>
          <Typography variant="h6">Top Artists</Typography>
          {userTopArtistsQuery.data.topartists?.artist
            ?.slice(0, 10)
            .map((a) => (
              <Typography key={a.mbid || a.name} variant="body2">
                {a.name} — {a.playcount} plays
              </Typography>
            ))}
        </Stack>
      )*/}

      {artistsGetTopTags.map((q) =>
        q.data?.toptags?.tag?.map((t) => (
          <Typography key={t.name} variant="body2">
            {t.name} — {t.count} plays
          </Typography>
        )),
      )}
    </Stack>
  );
};

export const Route = createFileRoute("/tagdle")({
  component: Tagdle,
});
