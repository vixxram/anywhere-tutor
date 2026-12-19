import type { Metadata } from "next";
import { AudiencePageView } from "@/components/audience";
import { audiencePage } from "@/content/audiences";

const page = audiencePage("centres");

export const metadata: Metadata = { title: page.meta.title, description: page.meta.description, alternates: { canonical: "/tuition-centres" } };

export default function CentresPage() {
  return <AudiencePageView page={page} />;
}
