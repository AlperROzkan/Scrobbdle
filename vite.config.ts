// vite.config.ts
import { defineConfig } from 'vite';
import tsConfigPaths from 'vite-tsconfig-paths';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { devtools } from '@tanstack/devtools-vite'


export default defineConfig({
    server: {
        port: 3000,
    },
    ssr: {
        noExternal: ['@mui/*'],
    },
    plugins: [
        devtools(),
        tsConfigPaths(),
        tanstackStart(),
        // react's vite plugin must come after start's vite plugin
        viteReact(),
    ],
})