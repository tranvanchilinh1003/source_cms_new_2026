import { getWebThemeSlug } from "@emdash-cms/theme-engine";
import BaseLayoutDefault from "../../../../themes/giao-dien-web/default/layouts/BaseLayout.astro";
import MarketingBlocksDefault from "../../../../themes/giao-dien-web/default/components/MarketingBlocks.astro";

const webThemes = {
	default: {
		BaseLayout: BaseLayoutDefault,
		MarketingBlocks: MarketingBlocksDefault,
	},
} as const;

export type WebTheme = {
	id: string;
	BaseLayout: (typeof webThemes)["default"]["BaseLayout"];
	MarketingBlocks: (typeof webThemes)["default"]["MarketingBlocks"];
};

export function getWebTheme(): WebTheme {
	const id = getWebThemeSlug();
	const mod = webThemes[id as keyof typeof webThemes];
	if (!mod) {
		throw new Error(
			`Unknown web theme "${id}". Set EMDASH_WEB_THEME to one of: ${Object.keys(webThemes).join(", ")}`,
		);
	}
	return { id, ...mod };
}
