import type { Metadata } from "next";
import demoCatalog from "../../../testapi.json";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonConfigurator from "@/components/configurator/JsonConfigurator";

export const instant = false;

export function generateStaticParams() {
  return Object.keys((demoCatalog as unknown as { configurators: Record<string, unknown> }).configurators).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const configurator = (demoCatalog as unknown as { configurators: Record<string, { title: string }> }).configurators[slug];

  return {
    title: configurator ? `${configurator.title} | enefree` : "Konfigurátor | enefree",
    description: configurator ? `Nastavte parametre pre riešenie ${configurator.title}.` : "Konfigurátor energetického riešenia.",
  };
}

export default async function DynamicConfiguratorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <>
      <Navbar />
      <JsonConfigurator slug={slug} />
      <Footer />
    </>
  );
}
