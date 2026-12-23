import "server-only";
import { connection } from "next/server";
import { requireUser } from "@/lib/auth";
import { managedChildren } from "@/lib/scope";

/** The signed-in parent, the children they run, and the one asked for (or the first). */
export async function pickChild(asked: string | string[] | undefined) {
  const user = await requireUser("parent");
  await connection();
  const kids = managedChildren(user.id).map((k) => ({ ...k }));
  return { user, kids, child: kids.find((k) => k.id === Number(asked)) ?? kids[0] ?? null };
}
