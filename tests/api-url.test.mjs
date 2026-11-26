import assert from "node:assert/strict"
import { describe, it } from "node:test"

import { buildApiUrl } from "../src/lib/api-url.ts"

const PRODUCTION_ORIGIN = "https://pizzahub-server-phi.vercel.app"
const PRODUCTION_API_BASE = `${PRODUCTION_ORIGIN}/api`
const FEATURED_PATH =
  "/menu-items?limit=6&page=1&sortBy=createdAt&sortOrder=desc"
const FEATURED_URL = `${PRODUCTION_API_BASE}${FEATURED_PATH}`

describe("buildApiUrl", () => {
  it("keeps /api when the configured base already includes it", () => {
    assert.equal(buildApiUrl(PRODUCTION_API_BASE, FEATURED_PATH), FEATURED_URL)
  })

  it("adds /api to an origin-only production base", () => {
    assert.equal(buildApiUrl(PRODUCTION_ORIGIN, FEATURED_PATH), FEATURED_URL)
  })

  it("does not duplicate /api when an endpoint already starts with it", () => {
    assert.equal(
      buildApiUrl(PRODUCTION_API_BASE, "/api/menu-items?limit=6"),
      `${PRODUCTION_API_BASE}/menu-items?limit=6`
    )
    assert.equal(
      buildApiUrl(PRODUCTION_ORIGIN, "api/menu-items?limit=6"),
      `${PRODUCTION_API_BASE}/menu-items?limit=6`
    )
  })

  it("preserves the localhost development base", () => {
    assert.equal(
      buildApiUrl("http://localhost:5000/api", FEATURED_PATH),
      `http://localhost:5000/api/menu-items?limit=6&page=1&sortBy=createdAt&sortOrder=desc`
    )
    assert.equal(
      buildApiUrl("http://localhost:5000", "/orders/my?page=1"),
      "http://localhost:5000/api/orders/my?page=1"
    )
  })

  it("preserves category and pagination query parameters", () => {
    assert.equal(
      buildApiUrl(
        PRODUCTION_API_BASE,
        "/menu-items?page=2&limit=12&category=pizza&sortBy=createdAt&sortOrder=desc"
      ),
      `${PRODUCTION_API_BASE}/menu-items?page=2&limit=12&category=pizza&sortBy=createdAt&sortOrder=desc`
    )
  })

  it("normalizes trailing slashes and ignores base query/hash", () => {
    assert.equal(
      buildApiUrl(`${PRODUCTION_ORIGIN}/api/?unused=1#fragment`, FEATURED_PATH),
      FEATURED_URL
    )
  })

  it("prefixes every backend endpoint family used by the client", () => {
    const paths = [
      "/menu-items",
      "/menu-items/mine?page=1",
      "/menu-items/abc123",
      "/menu-items/admin?status=pending",
      "/orders",
      "/orders/my?page=1",
      "/orders/vendor?page=1",
      "/users?role=vendor",
      "/admin/overview",
      "/transactions?page=1",
      "/subscriptions",
    ]

    for (const path of paths) {
      const url = buildApiUrl(PRODUCTION_ORIGIN, path)
      assert.ok(
        url.startsWith(`${PRODUCTION_API_BASE}/`),
        `${path} resolved to ${url}`
      )
      assert.equal(url.includes("/api/api/"), false)
    }
  })
})
