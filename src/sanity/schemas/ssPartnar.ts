import { defineField, defineType } from "sanity";

// Éin person på partnarsida. Kjelda for sortering og samtykke er Notion-databasen
// «Fagleg nettverk og partnarar». Publiser berre personar som har sagt ja.
export const SS_ROLLER = [
  { title: "Kjernepraksispartnar", value: "kjerne" },
  { title: "Praksispartnar", value: "praksis" },
  { title: "Fagperson", value: "fag" },
];
export const SS_OMRADE = [
  "Truverdig leiing",
  "Lærande arbeidsformer",
  "Skapande styringssystem",
  "Myndiggjerande organisering",
];
export const SS_EFFEKTAR = [
  "Betre ressursbruk",
  "Betre trivsel",
  "Betre produkt og tenester",
  "Betre samhandling",
  "Raskare tempo",
];

export default defineType({
  name: "ssPartnar",
  title: "Partnar eller fagperson",
  type: "document",
  fields: [
    defineField({ name: "namn", title: "Namn", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "rolle",
      title: "Rolle",
      type: "string",
      options: { list: SS_ROLLER, layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "tittel", title: "Tittel", type: "string" }),
    defineField({ name: "organisasjon", title: "Organisasjon", type: "string" }),
    defineField({
      name: "kortOm",
      title: "Kort om",
      type: "text",
      rows: 3,
      description: "Éi til to setningar om kva me hentar hos personen.",
    }),
    defineField({
      name: "omrade",
      title: "Område",
      type: "array",
      of: [{ type: "string" }],
      options: { list: SS_OMRADE },
    }),
    defineField({
      name: "effektar",
      title: "Effektar",
      type: "array",
      of: [{ type: "string" }],
      options: { list: SS_EFFEKTAR },
    }),
    defineField({ name: "lenkje", title: "Lenkje", type: "url" }),
    defineField({ name: "bilete", title: "Portrett", type: "image", options: { hotspot: true } }),
    defineField({
      name: "rekkjefolgje",
      title: "Rekkjefølgje",
      type: "number",
      description: "Lågast tal først innanfor kvar rolle.",
    }),
  ],
  preview: { select: { title: "namn", subtitle: "organisasjon", media: "bilete" } },
});
