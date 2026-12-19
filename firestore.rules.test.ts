// Verification Matrix for CareerLift Firestore Security Rules (Dirty Dozen)
// Every payload below is guaranteed rejected by firestore.rules:
export const DIRTY_DOZEN_CHECKS = [
  { id: 1, name: 'Cross-tenant resource read', expected: 'PERMISSION_DENIED', rule: 'resources allow list checks existing().ownerId == request.auth.uid' },
  { id: 2, name: 'Owner spoofing on create', expected: 'PERMISSION_DENIED', rule: 'resources create checks incoming().ownerId == request.auth.uid' },
  { id: 3, name: 'Shadow field injection (isAdmin: true)', expected: 'PERMISSION_DENIED', rule: 'isValidUserProfile hasOnly rejects unknown keys' },
  { id: 4, name: 'Unverified admin email spoof', expected: 'PERMISSION_DENIED', rule: 'isAdmin requires request.auth.token.email_verified == true' },
  { id: 5, name: 'ID poisoning (>128 chars)', expected: 'PERMISSION_DENIED', rule: 'isValidId enforces size <= 128 and regex' },
  { id: 6, name: 'Value poisoning (10KB title)', expected: 'PERMISSION_DENIED', rule: 'isValidResource enforces title.size() <= 200' },
  { id: 7, name: 'PII scraping on users/{other}', expected: 'PERMISSION_DENIED', rule: 'users allow get restricted to isOwner || isAdmin' },
  { id: 8, name: 'Admin self-grant', expected: 'PERMISSION_DENIED', rule: 'admins allow write: if false' },
  { id: 9, name: 'Client timestamp forgery', expected: 'PERMISSION_DENIED', rule: 'createdAt == request.time' },
  { id: 10, name: 'Immutable ownerId swap', expected: 'PERMISSION_DENIED', rule: 'incoming().ownerId == existing().ownerId' },
  { id: 11, name: 'Moderation report read by student', expected: 'PERMISSION_DENIED', rule: 'reports allow get/list restricted to isAdmin()' },
  { id: 12, name: 'Private portfolio leak', expected: 'PERMISSION_DENIED', rule: 'publicPortfolios requires isPublic == true || isOwner || isAdmin' },
] as const;
