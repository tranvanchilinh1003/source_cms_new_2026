/**
 * Central Postgres URL for EmDash apps. Secrets live in `.env`, not in git.
 */
export function getPostgresConnectionString(): string {
	return process.env.DATABASE_URL ?? "postgres://localhost:5432/emdash_site";
}
