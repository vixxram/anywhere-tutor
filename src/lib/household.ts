import "server-only";
import { getDb } from "./db";

// A home school can be run by two parents: the owner (who made it) and their partner.
// Everything a home school owns (child accounts via users.managed_by, courses via
// courses.family_id) points at the owner, so every check resolves a parent to the owner first.

/** The parent whose home school this parent runs: their partner's id if they joined one, else their own. */
export function familyOwner(parentId: number): number {
  const row = getDb().prepare("SELECT owner_id FROM family_partners WHERE partner_id = ?").get(parentId) as { owner_id: number } | undefined;
  return row?.owner_id ?? parentId;
}

/** Every parent who runs this owner's home school: the owner and any partner. */
export function familyParents(ownerId: number): number[] {
  const rows = getDb().prepare("SELECT partner_id FROM family_partners WHERE owner_id = ?").all(ownerId) as { partner_id: number }[];
  return [ownerId, ...rows.map((r) => r.partner_id)];
}

/** A parent's display name (for "You share this home school with ..."). */
export function parentName(id: number): string {
  return (getDb().prepare("SELECT name FROM users WHERE id = ?").get(id) as { name: string } | undefined)?.name ?? "";
}

/** The partners who share this owner's home school, by name. */
export function familyPartners(ownerId: number): { id: number; name: string; email: string }[] {
  return getDb()
    .prepare("SELECT u.id, u.name, u.email FROM family_partners p JOIN users u ON u.id = p.partner_id WHERE p.owner_id = ? ORDER BY u.name")
    .all(ownerId)
    .map((r) => ({ ...(r as { id: number; name: string; email: string }) }));
}
