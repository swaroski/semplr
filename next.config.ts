
/*
/ @type {import('next').NextConfig} /
const nextConfig = {
  webpack: (config) => {
    // Custom Webpack configuration
    if (process.env.NODE_ENV === 'development') {
      config.module.rules.push({
        test: /\.tsx?$/,
        use: [
          {
            loader: 'babel-loader',
            options: {
              presets: ['next/babel'],
            },
          },
        ],
      });
    }
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'semplr-fzrm.wp1.sh', // Add your hostname
        port: '', // Keep this empty for default ports
        pathname: '/wp-content/uploads/**', // Match all images in /wp-content/uploads/
      },
    ],
  },
};

module.exports = nextConfig;
*/





import type { NextConfig } from 'next';
import withBundleAnalyzer from '@next/bundle-analyzer';

const isAnalyze = process.env.ANALYZE === 'true';

const baseConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'semplr-fzrm.wp1.sh',
        port: '',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },

  webpack(config, { isServer }) {
    // Reduce big string serialization warnings
    config.cache = {
      type: 'filesystem',
      buildDependencies: {
        config: [__filename],
      },
    };

    // Optional: Customize Webpack further
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
};

const nextConfig = isAnalyze
  ? withBundleAnalyzer({ enabled: true })(baseConfig)
  : baseConfig;

export default nextConfig;
