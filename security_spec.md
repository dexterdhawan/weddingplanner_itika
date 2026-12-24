# Security Specification — Sanam Light Tent House

## 1. Data Invariants
1. Every document inside `/users/{userId}/**` belongs exclusively to `userId` (`ownerId == userId == request.auth.uid`); non-owners cannot read, list, create, update, or delete.
2. Customers cannot self-assign admin privileges or alter immutable ownership fields (`uid`, `ownerId`, `createdAt`, `referenceCode`).
3. Every `/bookings/{bookingId}` created by a signed-in user must bind `userId == request.auth.uid` and start with `status == 'Pending'`. Admin (`erenyenger11@gmail.com` with `email_verified == true` or doc in `/admins/{uid}`) may list all bookings and transition status/adminNotes.
4. Once a booking reaches a terminal state (`Completed` or `Cancelled`), only an admin can modify it.
5. Contact inquiries in `/inquiries/{inquiryId}` accept validated public creation with `status == 'New'`; only verified admins can read, list, or update them.
6. All string fields enforce `.size()` bounds; all numeric amounts enforce non-negative upper caps; all IDs match `^[a-zA-Z0-9_\-]+$`; all timestamps enforce `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Cross-user read**: User B attempts `get /users/userA/guests/g1`.
2. **Owner spoofing on create**: User B creates `/users/userB/expenses/e1` with `ownerId: "userA"`.
3. **Shadow field injection**: User creates `/users/userA` with extra field `isAdmin: true`.
4. **Admin self-registration**: User writes `/admins/{uid}` directly.
5. **Booking status forgery**: Customer creates `/bookings/b1` with `status: "Confirmed"`.
6. **Booking userId hijacking**: Customer B reads/lists `/bookings` where `userId == userA`.
7. **Terminal booking mutation**: Customer edits a booking whose status is `Cancelled`.
8. **Negative budget poisoning**: User creates expense with `plannedInr: -50000`.
9. **Oversized ID poisoning**: Attacker creates doc with 200-char ID or invalid symbols.
10. **Email spoofing without verification**: Token carries `email: "erenyenger11@gmail.com"` with `email_verified: false`.
11. **Inquiry PII scraping**: Non-admin user calls `list /inquiries`.
12. **Timestamp tampering**: Client submits `createdAt` from year 2099 instead of server timestamp.
