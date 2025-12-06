import {createFileRoute} from '@tanstack/react-router'
import {Tagdle} from "@/pages/Tagdle.tsx";
import {createServerFn} from "@tanstack/react-start";
import {TopArtists} from "@/types/api/topArtists.ts";
import http from "@/setup/axios";
import {z} from "zod";

const UserSchema = z.object({
    user: z.string(),
})


/**
 * Gets the 10 most listened artists from the given user.
 */
export const fetchMostListenedArtists = createServerFn({method: 'GET'})
    .inputValidator(UserSchema)
    .handler(async ({data}): Promise<TopArtists> => {
        const {data: response} = await http.get('', {
            params: {
                method: 'user.getTopArtists',
                user: `${data.user}`,
                limit: 10,
            },
        })
        return response as TopArtists
    });

export const Route = createFileRoute('/tagdle')({
    component: Tagdle,
})