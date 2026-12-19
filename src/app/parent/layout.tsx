import { requireUser } from "@/lib/auth";

export default async function ParentLayout({ children }: LayoutProps<"/parent">) {
  await requireUser("parent");
  return children;
}
