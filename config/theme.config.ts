/** Known web theme folders under `themes/giao-dien-web/`. */
export const webThemeSlugs = ["default"] as const;
export type WebThemeSlug = (typeof webThemeSlugs)[number];

/** Known admin theme folders under `themes/giao-dien-admin/`. */
export const adminThemeSlugs = ["default"] as const;
export type AdminThemeSlug = (typeof adminThemeSlugs)[number];

export const themeDefaults = {
	web: "default" satisfies WebThemeSlug,
	admin: "default" satisfies AdminThemeSlug,
} as const;
