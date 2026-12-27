import { BookPage } from "@/components/booking/book";
import { PageTitle } from "@/components/ui";
import { BOOK_TEXT } from "@/content/booking";
import { requireUser } from "@/lib/auth";

export const metadata = { title: BOOK_TEXT.title };

export default async function StudentBook({ searchParams }: PageProps<"/student/book">) {
  const user = await requireUser("student");
  return <div><PageTitle title={BOOK_TEXT.title} back={{ href: "/student/classes", label: "Classes" }} /><BookPage studentId={user.id} tutorId={Number((await searchParams).tutor)} asParent={false} /></div>;
}
