import {createFileRoute} from '@tanstack/react-router'
import {Typography} from "@mui/material";
import Grid from '@mui/material/Grid2';


export const Route = createFileRoute('/')({
    component: Home,
})

function Home() {
    return (
        <Grid container spacing={2}>
            <Grid size={12}>
                <Typography variant={"h1"}>scrobbdle</Typography>
            </Grid>
        </Grid>
    )
}