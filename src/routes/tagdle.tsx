import React from "react";
import {
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "@tanstack/react-form";
import { tagScoresQueryOptions } from "@/api/userGetTopTags.ts";
import type { UserGetTopArtistsRequest } from "@/types/api/requests/UserGetTopArtistsRequest";
import { TagScores } from "@/types/TagScores.ts";

/**
 * Component for the /tagdle route.
 * @constructor
 */
const Tagdle = () => {
  const [request, setRequest] = React.useState<UserGetTopArtistsRequest | null>(
    null,
  );

  // The tag scores for the given user.
  const tagScoresQuery = useQuery(tagScoresQueryOptions(request?.user ?? ""));

  const tagScores = tagScoresQuery.data ?? (new Map() as TagScores);

  const sortedScores = Array.from(tagScores.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 50);

  const isLoading = tagScoresQuery.isLoading && !!request?.user;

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
      {tagScoresQuery.isError && (
        <Typography color="error" variant="body2">
          {(tagScoresQuery.error as Error)?.message ?? "Failed to fetch"}
        </Typography>
      )}

      {isLoading && <Typography variant="body2">Loading scores...</Typography>}

      {tagScores.size > 0 && (
        <Paper elevation={2} sx={{ p: 2, mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            Top Tags
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Scores are calculated by distributing playcounts from your top 30
            artists among their most popular tags, weighted by each tag's
            relevance.
          </Typography>
          <List dense>
            {sortedScores.map(([name, score]) => (
              <React.Fragment key={name}>
                <ListItem
                  secondaryAction={
                    <Typography variant="body2" color="text.secondary">
                      {Math.round(score).toLocaleString()}
                    </Typography>
                  }
                >
                  <ListItemText primary={name} />
                </ListItem>
                <Divider component="li" />
              </React.Fragment>
            ))}
          </List>
        </Paper>
      )}
    </Stack>
  );
};

export const Route = createFileRoute("/tagdle")({
  component: Tagdle,
});
