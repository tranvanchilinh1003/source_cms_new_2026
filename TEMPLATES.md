# Starter apps and templates

The **`templates/`** directory was removed from this monorepo. New sites should use **`apps/site`** plus **`themes/giao-dien-web`** and **`themes/giao-dien-admin`**. To try a second app inside the workspace, copy `apps/site` to a new folder under `apps/` and give it a unique package name.

- **`npm create emdash@latest`** still scaffolds projects from the published repository **[emdash-cms/templates](https://github.com/emdash-cms/templates)** on GitHub (maintained via the `sync-templates` release workflow when a `templates/` tree is present in a fork).

- **Screenshots** in the root README still live under **`assets/templates/*/latest/`**; they are static assets only.

For contributor setup and checks, see [CONTRIBUTING.md](CONTRIBUTING.md).
