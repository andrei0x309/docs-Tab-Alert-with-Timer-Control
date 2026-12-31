// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeNext from 'starlight-theme-next';
import starlightPageActions from 'starlight-page-actions'
import svelte from '@astrojs/svelte';

// https://astro.build/config
export default defineConfig({
    site: 'https://tab-alert-timer.flashsoft.eu',
    integrations: [starlight({
        title: 'Tab Alert with Timer Control',
        customCss: ['./src/styles/custom.css'],
        head: [
            {
                tag: 'meta',
                attrs: {
                    property: 'og:image',
                    content: 'https://tab-alert-timer.flashsoft.eu/images/open-graph/open-graph-banner.webp',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    name: 'twitter:image',
                    content: 'https://tab-alert-timer.flashsoft.eu/images/open-graph/open-graph-banner.webp',
                },
            },
        ],
        logo: {
            src: './src/assets/tab-alert-logo.webp',
        },
        plugins: [starlightThemeNext(), starlightPageActions({
            share: true
        })],
        editLink: {
        baseUrl: 'https://github.com/andrei0x309/docs-Tab-Alert-with-Timer-Control/edit/main/docs/',
       },
        social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/andrei0x309' }],
        sidebar: [
            {
                label: 'Getting Started',
                items: [{ autogenerate: { directory: 'docs' } }]
            },
            {
                label: 'Support',
                items: [
                    { label: 'Changelog', slug: 'changelog' },
                    { label: 'Related projects', slug: 'related-projects' },
                ],
            },
        ],
		}), svelte()],
});