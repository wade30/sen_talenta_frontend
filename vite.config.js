import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';
import {process} from "zod/v4/core";

export default defineConfig(({ mode }) => {
    // Utilisation sécurisée de process.cwd
    const rootDir = typeof process !== 'undefined' && typeof process.cwd === 'function' ? process.cwd() : '.';
    const env = loadEnv(mode, rootDir, '');

    return {
        plugins: [react(), tailwindcss()],
        resolve: {
            alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
            extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json'],
        },
        server: {
            port: 5173,
            proxy: {
                '/api': { target: env.VITE_DEV_API_TARGET || 'http://localhost:8000', changeOrigin: true },
            },
        },
        build: {
            sourcemap: false,
            rollupOptions: {
                output: {
                    manualChunks(id) {
                        if (id.includes('node_modules')) {
                            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
                                return 'react';
                            }
                            if (id.includes('@tanstack') || id.includes('axios')) {
                                return 'data';
                            }
                            if (id.includes('recharts')) {
                                return 'charts';
                            }
                            if (id.includes('framer-motion')) {
                                return 'motion';
                            }
                        }
                    },
                },
            },
        },
    };
});