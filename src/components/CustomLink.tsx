import React from "react";
import { createLink } from "@tanstack/react-router";
import { Link } from "@mui/material";
import type { LinkProps } from "@mui/material";
import type { LinkComponent } from "@tanstack/react-router";

interface MUILinkProps extends LinkProps {
  // Add any additional props you want to pass to the Link
}

const MUILinkComponent = React.forwardRef<HTMLAnchorElement, MUILinkProps>(
  (props, ref) => <Link ref={ref} {...props} />,
);

MUILinkComponent.displayName = "MUILinkComponent";

const CreatedLinkComponent = createLink(MUILinkComponent);

/**
 * Custom link component for MUI from Start Material UI example.
 * @param props Link props.
 * @constructor
 */
export const CustomLink: LinkComponent<typeof MUILinkComponent> = (props) => {
  return <CreatedLinkComponent preload={"intent"} {...props} />;
};
