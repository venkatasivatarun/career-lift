# CareerLift Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Owner Isolation**: Private student collections (`users`, `resources`, `roadmaps`, `skillAssessments`, `projectSubmissions`, `opportunityBookmarks`, `mentorMessages`) are readable and writable only by their owner (`request.auth.uid == ownerId`) or a verified admin.
2. **PII Split Collection**: Public portfolios (`publicPortfolios/{userId}`) exclude private email, phone, and address fields. Private contact data resides strictly in `users/{userId}`.
3. **Immutable Identity & Timestamps**: `ownerId` / `uid` / `reporterId` and `createdAt` cannot be modified after creation. All writes require verified email (`request.auth.token.email_verified == true`) and server timestamps (`request.time`).
4. **Admin Escalation Prevention**: Clients can never write to `admins/{userId}` or set admin fields on `users/{userId}`. Admin checks verify `admins/{uid}` existence or the bootstrapped verified admin email.
5. **Bounded Payloads & Keys**: Every `create` enforces `hasAll` + `hasOnly` and explicit string `.size()` / array `.size()` caps. Every `update` invokes the `isValid[Entity]` helper and checks `diff().affectedKeys().hasOnly(...)`.
6. **Secure Queries**: Every `allow list` validates `resource.data` directly (never blanket `isSignedIn()` for user-owned collections).

## 2. Adversarial "Dirty Dozen" Payloads
1. **Cross-Tenant Resource Read**: User A queries `resources` where `ownerId == User B` -> DENIED.
2. **Owner Spoofing on Create**: User A creates a `resources` doc with `ownerId: User B` -> DENIED.
3. **Shadow Field Injection**: User A adds `isAdmin: true` to `users/{uid}` update -> DENIED (`hasOnly` rejects unknown key).
4. **Unverified Email Spoof**: Request with admin email string but `email_verified: false` -> DENIED.
5. **ID Poisoning**: Creating `resources/{1500-char-junk}` -> DENIED (`isValidId`).
6. **Value Poisoning**: Updating `resources.title` to a 10,000-character string -> DENIED (`isValidResource`).
7. **PII Scraping**: User A reads `users/{UserB}` -> DENIED.
8. **Admin Self-Grant**: User A writes to `admins/{UserA}` -> DENIED.
9. **Client Timestamp Forgery**: Creating a post with `createdAt` in 1999 -> DENIED (`== request.time`).
10. **Immutable Owner Swap**: Updating `roadmaps.ownerId` from User A to User B -> DENIED.
11. **Moderation Bypass**: User A attempts to read or resolve `reports/{id}` -> DENIED (admin only).
12. **Public Portfolio Leak**: Non-owner reads `publicPortfolios/{userId}` where `isPublic == false` -> DENIED.
