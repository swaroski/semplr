/** @type {import('next').NextConfig} */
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
