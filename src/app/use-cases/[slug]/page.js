import { PILLARS_DATA, getPillarBySlug } from "../../lib/pillars";
import PillarDetail from "../../components/PillarDetail";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return PILLARS_DATA.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const pillar = getPillarBySlug(params.slug);
  if (!pillar) return {};
  return { title: `Pillar ${pillar.id}: ${pillar.label} — Project Pegasus` };
}

export default function PillarPage({ params }) {
  const pillar = getPillarBySlug(params.slug);
  if (!pillar) notFound();
  return <PillarDetail pillar={pillar} />;
}
