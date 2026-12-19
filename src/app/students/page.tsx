import type { Metadata } from "next";
import { AudiencePageView } from "@/components/audience";
import { audiencePage } from "@/content/audiences";

const page = audiencePage("students");

export const metadata: Metadata = { title: page.meta.title, description: page.meta.description, alternates: { canonical: "/students" } };

export default function StudentsPage() {
  return <AudiencePageView page={page} />;
}
