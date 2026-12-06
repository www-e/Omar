import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
    turbopack: {},
    // /v8 is the procedural V8 engine study built by Vite at D:\forge\projects\v8-turbo and copied into
    // public/v8/. It is served verbatim rather than through a page: it owns the whole viewport, mounts its
    // own #stage/#hud/#boot nodes, and keeps its own CSS reset, so React must not wrap it. The bundle is
    // built with base '/v8/', so its asset URLs already resolve without a second rule.
    async rewrites() {
        return [{ source: '/v8', destination: '/v8/index.html' }];
    },
};

export default nextConfig;
