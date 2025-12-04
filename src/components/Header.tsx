import {AppBar, Box, css, styled, Toolbar} from "@mui/material";
import {CustomLink} from "@/components/CustomLink.tsx";

const StyledCustomLink = styled(CustomLink)(
    ({ theme }) => css`
    color: ${theme.palette.common.white};
  `,
)

export const Header = () => {
    return <Box sx={{flexGrow: 1}}>
        <AppBar position="static">
            <Toolbar sx={{gap:2}}>
                <StyledCustomLink to="/">Home</StyledCustomLink>
                <StyledCustomLink to="/tagdle">Tagdle</StyledCustomLink>
            </Toolbar>
        </AppBar>
    </Box>
};