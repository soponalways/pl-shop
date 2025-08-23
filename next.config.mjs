/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            {
                source: '/add-products',
                destination: '/dashboard/add-product',
                permanent: true,
            }
        ]
    }
};

export default nextConfig;
