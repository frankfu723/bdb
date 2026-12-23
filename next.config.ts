import type { NextConfig } from 'next';

// ==================================================
// DEPLOYMENT TARGET
// ==================================================

const IS_DOCKER =
  process.env.DEPLOY_TARGET === 'docker';

const PROJECT_ROOT = process.cwd();

// ==================================================
// NEXT CONFIG
// ==================================================

const nextConfig: NextConfig = {

  // 只有 Docker 部署才啟用 Standalone
  ...(IS_DOCKER
    ? {
        output: 'standalone' as const,
      }
    : {}),

  // 指定專案根目錄，避免 Multiple Lockfiles Warning
  turbopack: {
    root: PROJECT_ROOT,
  },

  outputFileTracingRoot: PROJECT_ROOT,
};

export default nextConfig;