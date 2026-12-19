import type { Metadata } from "next";
import { AudiencePageView } from "@/components/audience";
import { audiencePage } from "@/content/audiences";

const page = audiencePage("tutors");

export const metadata: Metadata = { title: page.meta.title, description: page.meta.description, alternates: { canonical: "/tutors" } };

export default function TutorsPage() {
  return <AudiencePageView page={page} />;
}
