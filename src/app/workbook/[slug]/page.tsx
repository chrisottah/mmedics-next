import WorkbookClient from "@/components/WorkbookClient";
import { books } from "@/lib/data";

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export default async function Workbook({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <WorkbookClient slug={slug} />;
}
