import {createFileRoute} from '@tanstack/react-router'
import {createServerFn} from "@tanstack/react-start";
import {TopArtists} from "@/types/api/topArtists.ts";
import http from "@/setup/axios";
import React from 'react'
import {Button, Stack, TextField, Typography} from '@mui/material'
import {UserGetTopArtistsRequestSchema} from "@/types/api/requests/UserGetTopArtistsRequest.ts";
import {userGetTopArtistsQueryOptions} from "@/api/userGetTopArtists.ts";
import {useQuery, useQueryClient} from "@tanstack/react-query";

/**
 * Gets the 30 most listened artists from the given user.
 */
export const fetchMostListenedArtists = createServerFn({method: 'GET'})
    .inputValidator(UserGetTopArtistsRequestSchema)
    .handler(async ({data}): Promise<TopArtists> => {
        const {data: response} = await http.get('', {
            params: {
                api_key: process.env.LAST_FM_API,
                method: 'user.getTopArtists',
                user: `${data.user}`,
                limit: 30,
            },
        })
        return response as TopArtists
    });

/**
 * The Tagdle minigame page
 * @constructor
 */
const Tagdle = () => {
    const [user, setUser] = React.useState('')
    const userTopArtistsQuery = useQuery(userGetTopArtistsQueryOptions({user}));
    const queryClient = useQueryClient();

    return (
        <Stack spacing={2} sx={{maxWidth: 480, mt: 4}}>
            <Typography variant="h4">Tagdle</Typography>
            <TextField
                label="Last.fm username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                size="small"
                fullWidth
            />
            <Button variant="contained" onClick={() => queryClient.invalidateQueries({queryKey: ['userGetTopArtists']})}
                    disabled={userTopArtistsQuery.isLoading || !user.trim()}>
                {userTopArtistsQuery.isLoading ? 'Loading…' : 'Fetch top artists'}
            </Button>

            {userTopArtistsQuery.isError && (
                <Typography color="error" variant="body2">
                    {userTopArtistsQuery.isError}
                </Typography>
            )}

            {userTopArtistsQuery.data && (
                <Stack spacing={1}>
                    <Typography variant="h6">Top Artists</Typography>
                    {userTopArtistsQuery.data.topartists?.artist?.slice(0, 10).map((a) => (
                        <Typography key={a.mbid || a.name} variant="body2">
                            {a.name} — {a.playcount} plays
                        </Typography>
                    ))}
                </Stack>
            )}
        </Stack>
    )
}

export const Route = createFileRoute('/tagdle')({
    component: Tagdle,
})