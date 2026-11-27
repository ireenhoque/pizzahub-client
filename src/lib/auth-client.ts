"use client"

import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins"

import { SIGNUP_ACCOUNT_TYPES, USER_ROLES } from "@/types"

// Browser auth client. Defaults to the same-origin `/api/auth` base URL, so
// session cookies stay first-party and no CORS is involved.
//
// `jwtClient()` exposes `authClient.token()` for the short-lived RS256 JWT.
// `inferAdditionalFields` mirrors the server's server-owned fields so session
// reads are typed without importing the server-only auth module.
export const authClient = createAuthClient({
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        role: {
          type: [...USER_ROLES],
          required: true,
          defaultValue: "customer",
          input: false,
          returned: true,
        },
        // Sign-up intent only, mirrored from the server auth schema so
        // `signUp.email({ accountType })` is typed. Never returned in sessions.
        accountType: {
          type: [...SIGNUP_ACCOUNT_TYPES],
          required: false,
          defaultValue: "customer",
          input: true,
          returned: false,
        },
        isBlocked: {
          type: "boolean",
          required: true,
          defaultValue: false,
          input: false,
          returned: true,
        },
      },
    }),
  ],
})
