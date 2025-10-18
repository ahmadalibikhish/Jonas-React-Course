/** @type {import('next').NextConfig} */
const nextConfig = {
    // output: 'standalone',
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'rjuphataieuslgzdkhjb.supabase.co',
                port: '',
                pathname: '/storage/v1/object/public/cabin-images/**',
            },
        ],
        qualities: [80],
    },
};

export default nextConfig;
