import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Подключаем серверную конфигурацию next-intl.
const withNextIntl = createNextIntlPlugin("./src/shared/config/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    globalNotFound: true,
  },
};

export default withNextIntl(nextConfig);
