# Theme `giao-dien-admin` / `default`

Skeleton for **admin shell** styling (sidebar, topbar, main). The real EmDash admin UI lives in `@emdash-cms/admin`; this folder holds **tokens + partials** to integrate later (e.g. dynamic CSS import or Astro islands).

- **`styles/admin-tokens.css`** — CSS variables.
- **`partials/`** — `AdminSidebar`, `AdminTopbar`, `AdminMain` placeholders.
- **`layouts/AdminShell.astro`** — composes the three regions + `<slot />`.

Env: `EMDASH_ADMIN_THEME` (default `default`) — used by apps to pick `themes/giao-dien-admin/<slug>/styles/admin-tokens.css`, passed to `emdash({ adminThemeStylesheets: [...] })`. Core loads it after `@emdash-cms/admin/styles.css` via `virtual:emdash/admin-theme.css` in `packages/core/src/astro/routes/admin.astro`.
