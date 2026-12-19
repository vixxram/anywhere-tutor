import type { Metadata } from "next";
import { AudiencePageView } from "@/components/audience";
import { audiencePage } from "@/content/audiences";

const page = audiencePage("parents");

export const metadata: Metadata = { title: page.meta.title, description: page.meta.description, alternates: { canonical: "/parents" } };

export default function ParentsPage() {
  return <AudiencePageView page={page} />;
}
