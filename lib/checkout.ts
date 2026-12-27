// The switch for taking money. Set to true to reopen checkout on the pages and on the server.
// The $19 AI plan also needs AI_PLAN_OPEN below, so opening the library does not open it.
export const CHECKOUT_OPEN: boolean = false

// Paused on 27 December 2026 (Oya's decision): no new subscribers and no new videos.
// Nobody who already pays is cancelled, and finished videos still open.
export const AI_PLAN_OPEN: boolean = false

export const AI_PLAN_PAUSED_NOTICE =
  "New sign-ups and new videos are paused. Videos already made can still be opened from their links."

export const CHECKOUT_CLOSED_NOTICE =
  "Checkout is closed for a short time while we improve it."
