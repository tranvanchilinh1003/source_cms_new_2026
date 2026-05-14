export function getWebThemeSlug(override?: string): string {
	const fromEnv =
		typeof process !== "undefined" && process.env?.EMDASH_WEB_THEME
			? process.env.EMDASH_WEB_THEME.trim()
			: "";
	return (override ?? fromEnv) || "default";
}

export function getAdminThemeSlug(override?: string): string {
	const fromEnv =
		typeof process !== "undefined" && process.env?.EMDASH_ADMIN_THEME
			? process.env.EMDASH_ADMIN_THEME.trim()
			: "";
	return (override ?? fromEnv) || "default";
}
