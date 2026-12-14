import { requireUser } from "@/lib/auth";

export default async function OwnerLayout({ children }: LayoutProps<"/owner">) {
  await requireUser("owner");
  return children;
}
