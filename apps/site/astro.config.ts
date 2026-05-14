import { existsSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import node from "@astrojs/node";
import react from "@astrojs/react";
import icon from "astro-iconset";
import { defineConfig, fontProviders } from "astro/config";
import emdash, { local } from "emdash/astro";
import { postgres } from "emdash/db";
import { getPostgresConnectionString } from "../../config/database.config";

const marketingBlocksEntry = new URL(
	"../../themes/giao-dien-web/default/plugins/marketing-blocks/index.ts",
	import.meta.url,
).href;

const nodeRequire = createRequire(import.meta.url);
const astroIconsetComponents = nodeRequire.resolve("astro-iconset/components");

const monorepoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const adminThemeSlug = process.env.EMDASH_ADMIN_THEME?.trim() || "default";
const adminThemeCssPath = path.join(
	monorepoRoot,
	"themes",
	"giao-dien-admin",
	adminThemeSlug,
	"styles",
	"admin-tokens.css",
);
const adminThemeStylesheets = existsSync(adminThemeCssPath) ? [adminThemeCssPath] : [];

export default defineConfig({
	output: "server",
	adapter: node({
		mode: "standalone",
	}),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		icon({
			include: {
				ph: [
					"chart-bar",
					"check-circle",
					"clock",
					"cloud",
					"code",
					"currency-dollar",
					"envelope",
					"globe",
					"heart",
					"lifebuoy",
					"lightning",
					"lock",
					"shield-check",
					"sparkle",
					"star",
					"users-three",
				],
			},
		}),
		emdash({
			database: postgres({
				connectionString: getPostgresConnectionString(),
			}),
			storage: local({
				directory: "./uploads",
				baseUrl: "/_emdash/api/media/file",
			}),
			adminThemeStylesheets,
			plugins: [
				{
					id: "marketing-blocks",
					version: "0.1.0",
					entrypoint: marketingBlocksEntry,
				},
			],
		}),
	],
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Inter",
			cssVariable: "--font-sans",
			weights: [400, 500, 600, 700, 800],
			fallbacks: ["sans-serif"],
		},
	],
	devToolbar: { enabled: false },
	vite: {
		resolve: {
			alias: {
				"astro-iconset/components": astroIconsetComponents,
			},
		},
		server: {
			fs: {
				allow: [monorepoRoot],
			},
		},
		ssr: {
			noExternal: ["astro-iconset"],
		},
	},
});
