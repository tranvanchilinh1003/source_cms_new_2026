import { getAdminThemeSlug } from "@emdash-cms/theme-engine";
import AdminShellDefault from "../../../../themes/giao-dien-admin/default/layouts/AdminShell.astro";

const adminThemes = {
	default: { AdminShell: AdminShellDefault },
} as const;

export type AdminTheme = {
	id: string;
	AdminShell: (typeof adminThemes)["default"]["AdminShell"];
};

/**
 * Resolved admin shell theme (for future integration with `@emdash-cms/admin`).
 * Today: only `default` under `themes/giao-dien-admin/`.
 */
export function getAdminTheme(): AdminTheme {
	const id = getAdminThemeSlug();
	const mod = adminThemes[id as keyof typeof adminThemes];
	if (!mod) {
		throw new Error(
			`Unknown admin theme "${id}". Set EMDASH_ADMIN_THEME to one of: ${Object.keys(adminThemes).join(", ")}`,
		);
	}
	return { id, ...mod };
}
