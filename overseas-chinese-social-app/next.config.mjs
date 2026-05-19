/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // 允许手机/局域网 IP 访问 dev 时加载 JS（否则只能滚动、无法点击）
  // 改完后必须重启 npm run dev；手机用 http://你的电脑IP:3000 访问
  allowedDevOrigins: ['192.168.50.66'],
}

export default nextConfig
