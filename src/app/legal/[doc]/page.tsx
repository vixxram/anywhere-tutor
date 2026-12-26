import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { LEGAL_TEXT, LEGAL_TITLES, LEGAL_VERSIONS, type LegalDoc } from "@/content/legal";

export function generateStaticParams() {
  return Object.keys(LEGAL_TEXT).map((doc) => ({ doc }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  return doc in LEGAL_TITLES ? { title: LEGAL_TITLES[doc as LegalDoc] } : {};
}

export default async function LegalPage({ params }: PageProps<"/legal/[doc]">) {
  const { doc } = await params;
  if (!(doc in LEGAL_TEXT)) notFound();
  const d = doc as LegalDoc;
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle title={LEGAL_TITLES[d]} />
      <p className="-mt-4 mb-4 text-xs text-slate-500">Version {LEGAL_VERSIONS[d]}</p>
      <Card className="text-sm [&_table]:w-full [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2 [&_th]:text-left">
        <Markdown>{LEGAL_TEXT[d]}</Markdown>
      </Card>
    </div>
  );
}
