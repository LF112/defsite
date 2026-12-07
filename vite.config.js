import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
	base: command === 'build' ? 'https://cdn.lfio.net/site/static/404/' : '/',
	resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
	build: { assetsInlineLimit: 0 },
	plugins: [
		vue(),
		{
			name: 'defsite-production-csp',
			apply: 'build',
			transformIndexHtml: {
				order: 'pre',
				handler: () => [{
					tag: 'meta',
					attrs: { 'http-equiv': 'Content-Security-Policy', content: 'default-src https:' },
					injectTo: 'head-prepend'
				}]
			}
		}
	]
}))
