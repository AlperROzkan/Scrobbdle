import {createServerFn} from "@tanstack/react-start";
import {UserGetTopArtistsResponse} from "@/types/api/responses/UserGetTopArtistsResponse.ts";
import http from "@/setup/axios";
import {queryOptions} from "@tanstack/react-query";
import {
    UserGetTopArtistsRequest,
    UserGetTopArtistsRequestSchema
} from "@/types/api/requests/UserGetTopArtistsRequest.ts";

/**
 * Gets the 30 most listened artists from the given user.
 */
export const userGetTopArtists = createServerFn({method: 'GET'})
    .inputValidator(UserGetTopArtistsRequestSchema)
    .handler(async ({data}): Promise<UserGetTopArtistsResponse> => {
        const {data: response} = await http.get('', {
            params: {
                api_key: process.env.LAST_FM_API,
                method: 'user.getTopArtists',
                user: `${data.user}`,
                limit: 30,
            },
        })
        return response as UserGetTopArtistsResponse
    });

/**
 * Creates a query options object for the userGetTopArtists query.
 * @param userGetTopArtistsRequest The request data.
 */
export const userGetTopArtistsQueryOptions = (userGetTopArtistsRequest: UserGetTopArtistsRequest) =>
    queryOptions({
        queryKey: ['userGetTopArtists', userGetTopArtistsRequest],
        queryFn: () => userGetTopArtists({data: userGetTopArtistsRequest}),
        staleTime: 2*60*10000,
    });