import { requireUser } from "@/lib/auth";

export default async function TutorLayout({ children }: LayoutProps<"/tutor">) {
  await requireUser("tutor");
  return children;
}
