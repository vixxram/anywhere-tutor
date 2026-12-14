import { requireUser } from "@/lib/auth";

export default async function StudentLayout({ children }: LayoutProps<"/student">) {
  await requireUser("student");
  return children;
}
