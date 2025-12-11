import React from 'react'
import { Button, Stack, TextField, Typography } from '@mui/material'
import type { TopArtists } from '@/types/api/topArtists'
import { fetchMostListenedArtists } from '@/routes/tagdle' // ensure it is exported

/**
 * The Tagdle minigame page
 * @constructor
 */
export const Tagdle = () => {
    const [user, setUser] = React.useState('')
    const [loading, setLoading] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)
    const [data, setData] = React.useState<TopArtists | null>(null)

    /**
     * Fetch the top artists for the given user.
     */
    const onFetch = async () => {
        setLoading(true)
        setError(null)
        try {
            const result = await fetchMostListenedArtists({ data: { user } })
            setData(result)
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : String(e ?? 'Failed to fetch')
            setError(message || 'Failed to fetch')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Stack spacing={2} sx={{ maxWidth: 480, mt: 4 }}>
            <Typography variant="h4">Tagdle</Typography>
            <TextField
                label="Last.fm username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                size="small"
                fullWidth
            />
            <Button variant="contained" onClick={onFetch} disabled={loading || !user.trim()}>
                {loading ? 'Loading…' : 'Fetch top artists'}
            </Button>

            {error && (
                <Typography color="error" variant="body2">
                    {error}
                </Typography>
            )}

            {data && (
                <Stack spacing={1}>
                    <Typography variant="h6">Top Artists</Typography>
                    {data.topartists?.artist?.slice(0, 10).map((a) => (
                        <Typography key={a.mbid || a.name} variant="body2">
                            {a.name} — {a.playcount} plays
                        </Typography>
                    ))}
                </Stack>
            )}
        </Stack>
    )
}