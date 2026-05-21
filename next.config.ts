import type { NextConfig } from "next";

/** 2 GB — keeps Turbopack from growing until the whole machine is exhausted */
const TURBOPACK_MEMORY_LIMIT = 2 * 1024 * 1024 * 1024;

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"],
    turbopackMemoryLimit: TURBOPACK_MEMORY_LIMIT,
    /** workerThreads uses less RAM than spawning many Node child processes */
    turbopackPluginRuntimeStrategy: "workerThreads",
    memoryBasedWorkersCount: true,
    cpus: 2,
    webpackMemoryOptimizations: true,
  },
};

export default nextConfig;
