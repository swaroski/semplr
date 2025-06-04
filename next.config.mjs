/*
/ @type {import('next').NextConfig} /
const nextConfig = {};

export default nextConfig;

*/ 



/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enables webpack 5 to handle chunking more efficiently
    webpack: (config, { isServer }) => {
      if (!isServer) {
        config.optimization.splitChunks = {
          chunks: 'all',
          minSize: 20000,  // You can increase this threshold as needed
        };
      }
      return config;
    },
  
    // Enable React Strict Mode for development to detect potential issues early
    reactStrictMode: true,
  
    // Optimize images during the build process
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
  
  export default nextConfig;
  
