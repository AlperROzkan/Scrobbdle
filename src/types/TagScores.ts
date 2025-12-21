import * as z from "zod";

/**
 * A map of tags
 */
export const TagScoresSchema = z.map(z.string(), z.number());

export type TagScores = z.infer<typeof TagScoresSchema>;
