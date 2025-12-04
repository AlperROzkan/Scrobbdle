import React, {ReactNode} from 'react'
import {createRootRoute, HeadContent, Outlet, Scripts,} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import {Header} from "@/components/Header.tsx";
import {ThemeProvider} from "@mui/material";
import {theme} from "@/setup/theme.ts";
import {NotFound} from "@/components/NotFound.tsx";
import {TanStackDevtools} from "@tanstack/react-devtools";


export const Route = createRootRoute({
    head: () => ({
        meta: [
            {
                charSet: 'utf-8',
            },
            {
                name: 'viewport',
                content: 'width=device-width, initial-scale=1',
            },
            {
                title: 'Scrobbdle',
            },
        ],
    }),
    component: RootComponent,
    notFoundComponent: () => <NotFound/>
})

function RootComponent() {
    return (
        <RootDocument>
            <Outlet/>
        </RootDocument>
    )
}

/**
 * Concentrates all the providers for the app in one function.
 * @param children The app.
 * @constructor
 */
function Providers({children}: { children: React.ReactNode }) {
    return (
        <ThemeProvider theme={theme}>
            {children}
        </ThemeProvider>
    );
}

function RootDocument({children}: Readonly<{ children: ReactNode }>) {
    return (
        <html>
        <head>
            <HeadContent/>
        </head>
        <body>
        <Providers>
            <Header/>
            {children}
            <Scripts/>
            <TanStackDevtools plugins={[
                {
                    name: 'TanStack Router',
                    render: <TanStackRouterDevtoolsPanel/>,
                },
            ]}/>
        </Providers>
        </body>
        </html>
    )
}