import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { SS_EFFEKTAR, SS_OMRADE } from "@/sanity/schemas/ssPartnar";
import SSTag from "../SSTag";
import SSPartnarListe, { type Partnar } from "./SSPartnarListe";

const STANDARD = {
  tagline: "Me står ikkje åleine",
  overskrift: "Partnarar og fagleg nettverk",
  ingress:
    "Det me gjer, har me lært av andre. Her er fagpersonane og praksispartnarane me står saman med. Nokre arbeider me med ute hos kundane. Andre held oss etterrettelege. Vil du etterprøve det me seier, er dette folka å spørje.",
};

export const metadata: Metadata = {
  title: STANDARD.overskrift,
  description: "Fagpersonane og praksispartnarane Selseng & Systaddal står saman med.",
  // Utkast: sida skal ikkje finnast i søk før «Synleg» er slått på i Studio og denne linja er teken ut.
  robots: { index: false, follow: false },
  openGraph: {
    title: `${STANDARD.overskrift} — Selseng & Systaddal`,
    url: "https://selsengsystaddal.no/partnarar",
  },
};

type Side = { tagline?: string; overskrift?: string; ingress?: string } | null;

async function hent(): Promise<{ side: Side; partnarar: (Partnar & { bilete?: unknown })[] }> {
  return client.fetch(
    `{
      "side": *[_type == "ssPartnarPage"][0]{tagline, overskrift, ingress},
      "partnarar": *[_type == "ssPartnar"] | order(coalesce(rekkjefolgje, 999) asc, namn asc){
        _id, namn, rolle, tittel, organisasjon, kortOm, omrade, effektar, lenkje, bilete
      }
    }`,
    {},
    { next: { revalidate: 60 } },
  );
}

export default async function PartnararPage() {
  const { side, partnarar } = await hent();
  // Sida finst ikkje før minst éin person er publisert i Sanity.
  if (!partnarar || partnarar.length === 0) notFound();

  const liste: Partnar[] = partnarar.map(({ bilete, ...p }) => ({
    ...p,
    portrett: bilete ? urlFor(bilete as never).width(128).height(128).url() : null,
  }));

  return (
    <article className="px-6 sm:px-10 pt-20 pb-20 sm:pt-28 sm:pb-28">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <SSTag>{side?.tagline || STANDARD.tagline}</SSTag>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium text-[#2F2B26] tracking-tight">
          {side?.overskrift || STANDARD.overskrift}
        </h1>
        <p className="mt-6 text-[#2F2B26] leading-[1.7] text-lg tracking-tight">
          {side?.ingress || STANDARD.ingress}
        </p>
        <SSPartnarListe partnarar={liste} omrade={SS_OMRADE} effektar={SS_EFFEKTAR} />
      </div>
    </article>
  );
}
