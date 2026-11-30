import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	reactStrictMode: false, // отключение ререндера компонентов
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'i.postimg.cc',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'media.dodostatic.net',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'cdn.dodostatic.net',
				pathname: '/**',
			},
			{
				protocol: 'http',
				hostname: 'localhost',
				pathname: '/**',
			},
		],
	},
	compiler: {
		removeConsole: false, // или `process.env.NODE_ENV === 'production'`, если нужно удалять только в продакшене
	},
}

export default nextConfig
