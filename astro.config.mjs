// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-basic-security).
	base: '/learn-basic-security',
	integrations: [
		starlight({
			title: 'Learn Basic Security',
			description: 'Belajar keamanan dasar aplikasi web: celah yang paling sering muncul, cara menutupnya, dan kebiasaan aman saat bekerja dengan AI agent.',
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			lastUpdated: false,
			customCss: ['./src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro' },
				head: [{ tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Mulai', 'getting-started'),
				section('Celah Web', 'web'),
				section('Autentikasi', 'auth'),
				section('Rahasia dan Kriptografi', 'secrets'),
				section('Infrastruktur', 'infra'),
				section('Keamanan AI', 'ai'),
			],
		}),
	],
});
