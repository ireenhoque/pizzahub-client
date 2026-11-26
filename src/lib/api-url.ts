/**
 * Builds an absolute backend URL with exactly one `/api` prefix.
 *
 * `NEXT_PUBLIC_*` values are inlined at build time, so a deployed bundle can
 * contain an origin-only value even when the Vercel variable includes `/api`.
 * Keeping the join in a pure helper makes that normalization shared by the
 * production client and its tests.
 */
export function buildApiUrl(baseUrl: string, path: string): string {
  const base = new URL(baseUrl)
  const segments = base.pathname.split("/").filter(Boolean)
  if (!segments.includes("api")) segments.push("api")

  base.pathname = `/${segments.join("/")}`
  base.search = ""
  base.hash = ""

  const relative = path.replace(/^\/+/, "")
  const endpoint =
    relative === "api" || relative.startsWith("api/")
      ? relative.replace(/^api\/?/, "")
      : relative

  return `${base.toString().replace(/\/+$/, "")}/${endpoint}`
}
