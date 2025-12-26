import { Button, Stack, Typography } from "@mui/material";

interface TagdleButtonProps {
  tag: [string, number];
  showScore?: boolean;
  onClick?: (tag: [string, number]) => void;
}

/**
 * Button to display a tag with a compatibility score underneath it.
 * The score can be hidden or shown.
 */
export const TagdleButton = ({
  tag,
  showScore = false,
  onClick,
}: TagdleButtonProps) => {
  return (
    <Button
      variant="outlined"
      onClick={() => onClick?.(tag)}
      sx={{ textTransform: "none", py: 1 }}
    >
      <Stack alignItems="center">
        <Typography variant="body1" sx={{ textTransform: "capitalize" }}>
          {tag[0]}
        </Typography>
        {showScore ? (
          <Typography variant="caption" color="text.secondary">
            {Math.round(tag[1]).toLocaleString()}
          </Typography>
        ) : (
          "?"
        )}
      </Stack>
    </Button>
  );
};
