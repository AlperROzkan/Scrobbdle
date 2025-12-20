import {createServerFn} from "@tanstack/react-start";
import {ArtistGetTopTagsRequest, ArtistGetTopTagsRequestSchema} from "@/types/api/requests/ArtistGetTopTagsRequest.ts";
import {ArtistGetTopTagsResponse} from "@/types/api/responses/ArtistGetTopTagsResponse.ts";
import http from "@/setup/axios.ts";
import {queryOptions} from "@tanstack/react-query";

/**
 * Gets the top tags for a given artist.
 */
export const artistGetTopTags = createServerFn({method: 'GET'})
    .inputValidator(ArtistGetTopTagsRequestSchema)
    .handler(async ({data}): Promise<ArtistGetTopTagsResponse> => {
        const {data: response} = await http.get('', {
            params: {
                api_key: process.env.LAST_FM_API,
                method: 'artist.getTopTags',
                mbid: data.mbid,
                artist: data.artist
            },
        });
        return response as ArtistGetTopTagsResponse;
    });

/**
 * Creates a query options object for the artistGetTopTags query.
 * @param artistGetTopTagsRequest The artist's mbid or name.
 */
export const artistGetTopTagsQueryOptions = (artistGetTopTagsRequest: ArtistGetTopTagsRequest) =>
    queryOptions({
        queryKey: ['artistGetTopTags', artistGetTopTagsRequest],
        queryFn: () => artistGetTopTags({data: artistGetTopTagsRequest}),
        staleTime: 2*60*10000,
    });
