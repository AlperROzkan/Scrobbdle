import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import {QueryClient} from "@tanstack/query-core";
import {setupRouterSsrQueryIntegration} from "@tanstack/react-router-ssr-query";

export function getRouter() {
    const queryClient = new QueryClient();

    const router = createRouter({
        context: { queryClient },
        routeTree,
        scrollRestoration: true,
    })
    setupRouterSsrQueryIntegration({
        router,
        queryClient,
    });
    return router
}